import Group from '../models/Group.js'
import Expense from '../models/Expense.js'

export const getGroups = async (req, res) => {
  try {
    const groups = await Group.find({
      owner: req.user._id,
    }).sort({ createdAt: -1 })

    return res.status(200).json({
      success: true,
      groups,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve groups',
    })
  }
}

export const createGroup = async (req, res) => {
  try {
    const { name, members } = req.body

    if (typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: 'A valid group name is required',
      })
    }

    if (!Array.isArray(members) || members.some(member => typeof member !== 'string')) {
      return res.status(400).json({
        success: false,
        message: 'Members must be provided as a list of names',
      })
    }

    const cleanedMembers = members
      .map(member => member.trim())
      .filter(Boolean)

    if (cleanedMembers.length < 2 || cleanedMembers.length > 6) {
      return res.status(400).json({
        success: false,
        message: 'A group must have between 2 and 6 members',
      })
    }

    const uniqueMembers = new Set(
      cleanedMembers.map(member => member.toLowerCase())
    )

    if (uniqueMembers.size !== cleanedMembers.length) {
      return res.status(400).json({
        success: false,
        message: 'Duplicate member names are not allowed',
      })
    }

    const group = await Group.create({
      name: name.trim(),
      members: cleanedMembers,
      owner: req.user._id,
    })

    return res.status(201).json({
      success: true,
      group,
    })
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message || 'Unable to create group',
    })
  }
}

export const deleteGroup = async (req, res) => {
  try {
    const group = await Group.findOne({
      _id: req.params.id,
      owner: req.user._id,
    })

    if (!group) {
      return res.status(404).json({
        success: false,
        message: 'Group not found',
      })
    }

    await Expense.deleteMany({
      group: group._id,
    })

    await group.deleteOne()

    return res.status(200).json({
      success: true,
      message: 'Group and its expenses deleted successfully',
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Unable to delete group',
    })
  }
}