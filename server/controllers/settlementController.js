import mongoose from 'mongoose'
import Group from '../models/Group.js'
import Expense from '../models/Expense.js'
import {
  calculateSettlementSummary,
  calculateSettlements,
} from '../utils/settlementCalculator.js'

export const getSettlements = async (req, res) => {
  try {
    const { groupId } = req.params

    if (!mongoose.Types.ObjectId.isValid(groupId)) {
      return res.status(404).json({
        success: false,
        message: 'Group not found',
      })
    }

    const group = await Group.findOne({
      _id: groupId,
      owner: req.user._id,
    })

    if (!group) {
      return res.status(404).json({
        success: false,
        message: 'Group not found',
      })
    }

    const expenses = await Expense.find({
      group: group._id,
    }).lean()

    const summary = calculateSettlementSummary(
      group.members,
      expenses
    )

    const settlements = calculateSettlements(
      group.members,
      expenses
    )

    return res.status(200).json({
      success: true,
      data: {
        group: {
          id: group._id,
          name: group.name,
          members: group.members,
        },
        totalExpenses: summary.total,
        sharePerPerson: summary.sharePerPerson,
        balances: summary.balances,
        settlements,
        isSettled: settlements.length === 0,
      },
    })
  } catch (error) {
    console.error('Settlement calculation error:', error)

    return res.status(500).json({
      success: false,
      message: 'Unable to calculate settlements',
    })
  }
}
