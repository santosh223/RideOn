const ContactForm = require("../model/ContactFormModel");
const { sender } = require("../service/mailSender");

exports.submitContactForm = async (req, res) => {
  try {
    const {
      name,
      email,
      vehicleType,
      model,
      pricePerHour,
      rentalType,
      date,
      returnDate,
      rentalHours,
      message,
      idProof,
    } = req.body;

    // Basic validation for required fields
    if (
      !name ||
      !email ||
      !vehicleType ||
      !model ||
      pricePerHour == null ||
      !rentalType ||
      !date ||
      !idProof // idProof required as per schema
    ) {
      return res.status(400).json({
        message: "All required fields must be filled",
      });
    }

    // Conditional validation
    if (rentalType === "day" && !returnDate) {
      return res.status(400).json({
        message: "Return date is required for day rental",
      });
    }

    if (rentalType === "hour" && (!rentalHours || rentalHours < 1)) {
      return res.status(400).json({
        message: "Rental hours must be at least 1 for hour rental",
      });
    }

    // Create new contact form entry
    const newContact = new ContactForm({
      name,
      email,
      vehicleType,
      model,
      pricePerHour,
      rentalType,
      date,
      returnDate: rentalType === "day" ? returnDate : undefined,
      rentalHours: rentalType === "hour" ? rentalHours : undefined,
      message,
      idProof,
    });

    // Optionally send notification/email
    await sender(newContact);

    // Save form data to database
    const savedContact = await newContact.save();

    return res.status(201).json({
      message: "Contact form submitted successfully",
      contact: savedContact,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "server error",
    });
  }
};
