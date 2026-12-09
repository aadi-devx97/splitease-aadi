import Person from '../models/Person.js'
import Expense from '../models/Expense.js'

export const getPeople = async (req, res) => {
  try {
    const people = await Person.find().sort({ createdAt: 1 })

    res.status(200).json({
      success: true,
      count: people.length,
      data: people,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

export const addPerson = async (req, res) => {
  try {
    const { name } = req.body

    if (typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Person name is required',
      })
    }

    const normalizedName = name.trim()

    const existingPerson = await Person.findOne({
      name: { $regex: `^${normalizedName}$`, $options: 'i' },
    })

    if (existingPerson) {
      return res.status(400).json({
        success: false,
        message: 'This person already exists',
      })
    }

    const person = await Person.create({ name: normalizedName })

    res.status(201).json({
      success: true,
      message: 'Person added successfully',
      data: person,
    })
  } catch (error) {
    const status = error.code === 11000 ? 400 : 500

    res.status(status).json({
      success: false,
      message: error.code === 11000
        ? 'This person already exists'
        : error.message,
    })
  }
}

export const deletePerson = async (req, res) => {
  try {
    const person = await Person.findByIdAndDelete(req.params.id)

    if (!person) {
      return res.status(404).json({
        success: false,
        message: 'Person not found',
      })
    }

    await Expense.deleteMany({ paidBy: person.name })

    res.status(200).json({
      success: true,
      message: 'Person and their expenses deleted successfully',
    })
  } catch (error) {
    const status = error.name === 'CastError' ? 400 : 500

    res.status(status).json({
      success: false,
      message: error.message,
    })
  }
}
