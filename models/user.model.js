const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters long'],
      maxlength: [60, 'Name cannot exceed 60 characters']
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Email must be valid']
    },
    age: {
      type: Number,
      min: [13, 'Age must be at least 13'],
      max: [120, 'Age must be less than or equal to 120']
    },
    favoriteGenre: {
      type: String,
      trim: true,
      maxlength: [50, 'Favorite genre cannot exceed 50 characters']
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('User', userSchema);
