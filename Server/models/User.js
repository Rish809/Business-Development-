const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    name:     { type: String, required: true, trim: true },
    email:    { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true, minlength: 6, select: false },
    role: {
      type: String,
      enum: ['admin', 'manager', 'bda_senior', 'bda_associate'],
      default: 'bda_associate',
    },
    avatar:      { type: String, default: '' },
    phone:       { type: String, default: '' },
    department:  { type: String, default: 'Business Development' },
    isActive:    { type: Boolean, default: true },
    lastLogin:   { type: Date },
    target: {
      monthly:   { type: Number, default: 0 },
      quarterly: { type: Number, default: 0 },
    },
  },
  { timestamps: true }
);

// Hash password before save
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Match password
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Virtual: initials for avatar
userSchema.virtual('initials').get(function () {
  return this.name.split(' ').map((n) => n[0]).join('').toUpperCase();
});

module.exports = mongoose.model('User', userSchema);
