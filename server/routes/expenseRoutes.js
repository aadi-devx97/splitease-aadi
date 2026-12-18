import express from 'express'

import {
  getExpenses,
  addExpense,
  updateExpense,
  deleteExpense,
} from '../controllers/expenseController.js'

import protect from '../middleware/authMiddleware.js'

const router = express.Router()

router.use(protect)

router.get('/:groupId/expenses', getExpenses)
router.post('/:groupId/expenses', addExpense)
router.put('/:groupId/expenses/:expenseId', updateExpense)
router.delete('/:groupId/expenses/:expenseId', deleteExpense)

export default router