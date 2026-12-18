import express from 'express'

import {
  getExpenses,
  addExpense,
  updateExpense,
  deleteExpense,
} from '../controllers/expenseController.js'

import protect from '../middleware/authMiddleware.js'

const router = express.Router({ mergeParams: true })

router.use(protect)

router.get('/', getExpenses)
router.post('/', addExpense)
router.put('/:expenseId', updateExpense)
router.delete('/:expenseId', deleteExpense)

export default router