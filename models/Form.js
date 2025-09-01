const mongoose = require("mongoose");

const formEntrySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    gender: {
      type: String,
      enum: ["male", "female", "non-binary", "prefer-not-to-say"],
      required: true,
    },
    age: {
      type: Number,
      min: 12,
      max: 40,
      required: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    concerns: {
      type: [String],
      enum: [
        "Anxiety",
        "Depression",
        "Panic disorder",
        "Stress",
        "Relationship",
        "ADHD",
        "Other",
      ],
      required: true,
    },
    otherConcern: {
      type: String,
      trim: true,
    },
    previousTherapy: {
      type: String,
      enum: ["yes", "no"],
      required: true,
    },
    communicationMode: {
      type: String,
      enum: ["email", "phone-call", "whatsapp"],
      required: true,
    },
    howDidYouKnow: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("FormEntry", formEntrySchema);
