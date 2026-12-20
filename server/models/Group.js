import mongoose from 'mongoose'

const groupSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Group name is required'],
      trim: true,
      minlength: [1, 'Group name must contain at least 1 character'],
      maxlength: [60, 'Group name cannot exceed 60 characters'],
    },

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    members: {
      type: [String],
      required: true,
      validate: {
        validator: (members) =>
          members.length >= 2 && members.length <= 6,
        message: 'A group must have between 2 and 6 members',
      },
    },
  },
  {
    timestamps: true,
  }
)

const Group = mongoose.model('Group', groupSchema)

export default Group