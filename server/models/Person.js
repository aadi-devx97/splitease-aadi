import mongoose from 'mongoose'

const personSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Person name is required'],
      trim: true,
      minlength: [2, 'Name must contain at least 2 characters'],
      maxlength: [40, 'Name cannot exceed 40 characters'],
    },
  },
  {
    timestamps: true,
  }
)

personSchema.index({ name: 1 }, { unique: true })

const Person = mongoose.model('Person', personSchema)

export default Person
