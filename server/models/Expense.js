import mongoose from 'mongoose'

const expenseSchema = new mongoose.Schema(
  {
    description: {
      type: String,
      required: [true, 'Expense description is required'],
      trim: true,
    },

    amount: {
      type: Number,
      required: [true, 'Expense amount is required'],
      min: [0.01, 'Amount must be greater than 0'],
    },

    paidBy: {
      type: String,
      required: [true, 'Payer name is required'],
      trim: true,
    },

    group: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Group',
      required: [true, 'Expense must belong to a group'],
    },

    date: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
)

const Expense = mongoose.model('Expense', expenseSchema)

export default Expense