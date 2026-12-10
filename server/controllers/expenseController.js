import Expense from '../models/Expense.js'
import Person from '../models/Person.js'

export const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count: expenses.length,
      data: expenses,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

export const addExpense = async (req, res) => {
  try {
    const { description, amount, paidBy } = req.body

    if (!description?.trim() || !paidBy?.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Description and payer are required',
      })
    }

    const numericAmount = Number(amount)

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Amount must be a valid number greater than 0',
      })
    }

    const person = await Person.findOne({
      name: { $regex: `^${paidBy.trim()}$`, $options: 'i' },
    })

    if (!person) {
      return res.status(404).json({
        success: false,
        message: 'Payer does not exist in this group',
      })
    }

    const expense = await Expense.create({
      description: description.trim(),
      amount: numericAmount,
      paidBy: person.name,
    })

    res.status(201).json({
      success: true,
      message: 'Expense added successfully',
      data: expense,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

export const updateExpense = async (req, res) => {
  try {
    const { description, amount, paidBy } = req.body

    if (
      description !== undefined &&
      (typeof description !== 'string' || !description.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: 'Description cannot be empty',
      })
    }

    if (amount !== undefined) {
      const numericAmount = Number(amount)

      if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
        return res.status(400).json({
          success: false,
          message: 'Amount must be a valid number greater than 0',
        })
      }
    }

    const updates = {}

    if (description !== undefined) {
      updates.description = description.trim()
    }

    if (amount !== undefined) {
      updates.amount = Number(amount)
    }

    if (paidBy !== undefined) {
      if (typeof paidBy !== 'string' || !paidBy.trim()) {
        return res.status(400).json({
          success: false,
          message: 'Payer name cannot be empty',
        })
      }

      const person = await Person.findOne({
        name: { $regex: `^${paidBy.trim()}$`, $options: 'i' },
      })

      if (!person) {
        return res.status(404).json({
          success: false,
          message: 'Payer does not exist in this group',
        })
      }

      updates.paidBy = person.name
    }

    const expense = await Expense.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    )

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: 'Expense not found',
      })
    }

    res.status(200).json({
      success: true,
      message: 'Expense updated successfully',
      data: expense,
    })
  } catch (error) {
    const status = error.name === 'CastError' ? 400 : 500

    res.status(status).json({
      success: false,
      message: error.message,
    })
  }
}

export const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findByIdAndDelete(req.params.id)

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: 'Expense not found',
      })
    }

    res.status(200).json({
      success: true,
      message: 'Expense deleted successfully',
    })
  } catch (error) {
    const status = error.name === 'CastError' ? 400 : 500

    res.status(status).json({
      success: false,
      message: error.message,
    })
  }
}
