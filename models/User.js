const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userSchema = new Schema(
  {
    first_name: { type: String, required: true },
    last_name: { type: String, required: true },
    email_data: {
      email_id: { type: String, required: true, unique: true }, // make it required for admin
      temp_email_id: { type: String },
      is_validated: { type: Boolean, default: false },
      timestamp: { type: Date },
    },
    password: { type: String, required: true }, // bcrypt hash stored
    role: {
      type: String,
      enum: ['ADMIN'],
      default: 'ADMIN', // since only admin logs in
    },
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

userSchema.index({
  first_name: 'text',
  last_name: 'text',
  'email_data.email_id': 'text',
});

userSchema.set('toJSON', {
  transform: (doc, ret) => {
    ret.id = ret._id;
    delete ret._id;
    delete ret.__v;
    delete ret.password; // hide password in response
  },
});

module.exports = mongoose.model('User', userSchema);
