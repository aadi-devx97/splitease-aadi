import mongoose from 'mongoose'
import Expense from '../models/Expense.js'
import Group from '../models/Group.js'

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id)

const findUserGroup = async (groupId, userId) => {
  if (!isValidId(groupId)) return null

  return Group.findOne({
    _id: groupId,
    owner: userId,
  })
}

export const getExpenses = async (req, res) => {
  try {
    const group = await findUserGroup(req.params.groupId, req.user._id)

    if (!group) {
      return res.status(404).json({
        success: false,
        message: 'Group not found',
      })
    }

    const expenses = await Expense.find({
      group: group._id,
    }).sort({ createdAt: -1 })

    return res.status(200).json({
      success: true,
      count: expenses.length,
      data: expenses,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Unable to retrieve expenses',
    })
  }
}

export const addExpense = async (req, res) => {
  try {
    const group = await findUserGroup(req.params.groupId, req.user._id)

    if (!group) {
      return res.status(404).json({
        success: false,
        message: 'Group not found',
      })
    }

    const { description, amount, paidBy } = req.body || {}

    if (
      typeof description !== 'string' ||
      !description.trim() ||
      description.trim().length > 100 ||
      typeof paidBy !== 'string' ||
      !paidBy.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: 'Valid description and payer are required',
      })
    }

    const numericAmount = Number(amount)

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Amount must be greater than 0',
      })
    }

    const member = group.members.find(
      name => name.toLowerCase() === paidBy.trim().toLowerCase()
    )

    if (!member) {
      return res.status(400).json({
        success: false,
        message: 'Payer must be a member of this group',
      })
    }

    const expense = await Expense.create({
      description: description.trim(),
      amount: numericAmount,
      paidBy: member,
      group: group._id,
    })

    return res.status(201).json({
      success: true,
      message: 'Expense added successfully',
      data: expense,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Unable to add expense',
    })
  }
}

export const updateExpense = async (req, res) => {
  try {
    const group = await findUserGroup(req.params.groupId, req.user._id)

    if (!group) {
      return res.status(404).json({
        success: false,
        message: 'Group not found',
      })
    }

    if (!isValidId(req.params.expenseId)) {
      return res.status(404).json({
        success: false,
        message: 'Expense not found',
      })
    }

    const expense = await Expense.findOne({
      _id: req.params.expenseId,
      group: group._id,
    })

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: 'Expense not found',
      })
    }

    const { description, amount, paidBy } = req.body || {}

    if (description !== undefined) {
      if (
        typeof description !== 'string' ||
        !description.trim() ||
        description.trim().length > 100
      ) {
        return res.status(400).json({
          success: false,
          message: 'Description must contain between 1 and 100 characters',
        })
      }

      expense.description = description.trim()
    }

    if (amount !== undefined) {
      const numericAmount = Number(amount)

      if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
        return res.status(400).json({
          success: false,
          message: 'Amount must be greater than 0',
        })
      }

      expense.amount = numericAmount
    }

    if (paidBy !== undefined) {
      if (typeof paidBy !== 'string' || !paidBy.trim()) {
        return res.status(400).json({
          success: false,
          message: 'Payer name cannot be empty',
        })
      }

      const member = group.members.find(
        name => name.toLowerCase() === paidBy.trim().toLowerCase()
      )

      if (!member) {
        return res.status(400).json({
          success: false,
          message: 'Payer must be a member of this group',
        })
      }

      expense.paidBy = member
    }

    await expense.save()

    return res.status(200).json({
      success: true,
      message: 'Expense updated successfully',
      data: expense,
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Unable to update expense',
    })
  }
}

export const deleteExpense = async (req, res) => {
  try {
    const group = await findUserGroup(req.params.groupId, req.user._id)

    if (!group) {
      return res.status(404).json({
        success: false,
        message: 'Group not found',
      })
    }

    if (!isValidId(req.params.expenseId)) {
      return res.status(404).json({
        success: false,
        message: 'Expense not found',
      })
    }

    const expense = await Expense.findOneAndDelete({
      _id: req.params.expenseId,
      group: group._id,
    })

    if (!expense) {
      return res.status(404).json({
        success: false,
        message: 'Expense not found',
      })
    }

    return res.status(200).json({
      success: true,
      message: 'Expense deleted successfully',
    })
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Unable to delete expense',
    })
  }
}