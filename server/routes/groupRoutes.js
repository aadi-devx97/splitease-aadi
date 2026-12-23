import express from 'express'
import {
  getGroups,
  createGroup,
  deleteGroup,
} from '../controllers/groupController.js'
import { getSettlements } from '../controllers/settlementController.js'
import protect from '../middleware/authMiddleware.js'
import expenseRoutes from './expenseRoutes.js'

const router = express.Router()

router.use(protect)

router.get('/', getGroups)
router.post('/', createGroup)
router.delete('/:id', deleteGroup)

router.get('/:groupId/settlements', getSettlements)

router.use('/:groupId/expenses', expenseRoutes)

export default router
