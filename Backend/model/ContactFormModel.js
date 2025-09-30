const mongoose = require('mongoose');

const contactFormSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"],
    trim: true,
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    trim: true,
    lowercase: true,
    match: [/.+\@.+\..+/, "Please provide a valid email address"],
  },
  vehicleType: {
    type: String,
    enum: ["Car", "Bike"],
    required: [true, "Vehicle type is required"],
  },
  model: {
    type: String,
    required: [true, "Model is required"],
    trim: true,
  },
  pricePerHour: {
    type: Number,
    required: [true, "Price per hour is required"],
    min: 0,
  },
  rentalType: {
    type: String,
    enum: ["hour", "day"],
    required: [true, "Rental type is required"],
  },
  date: {
    type: Date,
    required: [true, "Start date is required"],
  },
  returnDate: {
    type: Date,
    // Required only if rentalType is "day"
  },
  rentalHours: {
    type: Number,
    // Required only if rentalType is "hour"
    min: 1,
  },
  message: {
    type: String,
    trim: true,
  },
  idProof: {
    type: String,
    required: [true, "ID Proof is required"],
    trim: true,
  }
}, { timestamps: true });

module.exports = mongoose.model('ContactForm', contactFormSchema);
