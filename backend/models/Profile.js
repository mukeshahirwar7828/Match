const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: [50, 'Name cannot exceed 50 characters'],
    },
    instagram: {
      type: String,
      required: [true, 'Instagram ID is required'],
      trim: true,
      maxlength: [30, 'Instagram ID cannot exceed 30 characters'],
    },
    snapchat: {
      type: String,
      required: [true, 'Snapchat ID is required'],
      trim: true,
      maxlength: [30, 'Snapchat ID cannot exceed 30 characters'],
    },
    profilePic: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Profile', profileSchema);
