const nodemailer = require("nodemailer");
require("dotenv").config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL,
    pass: process.env.EMAIL_PASS,
  },
});

exports.sender = async (contact) => {
  // Prepare email content
  const mailOptions = {
    from: `"Santosh Yadav" <${process.env.EMAIL}>`,
    to: contact.email,
    subject: "Booking Confirmation & Details",
    text: `
      Dear ${contact.name},

      Thank you for your booking.

      Vehicle Type: ${contact.vehicleType}
      Model: ${contact.model}
      Rental Type: ${contact.rentalType}
      Price per Hour/Day: ₹${contact.pricePerHour}
      Rental Start Date: ${contact.date}
      ${contact.rentalType === "day" ? `Return Date: ${contact.returnDate}` : `Rental Hours: ${contact.rentalHours}`}
      
      Additional Message:
      ${contact.message || "No additional notes."}

      ID Proof submitted: ${contact.idProof}

      Regards,
      Santosh Yadav
    `,
    html: `
      <p>Dear ${contact.name},</p>
      <p>Thank you for your booking.</p>
      <ul>
        <li><strong>Vehicle Type:</strong> ${contact.vehicleType}</li>
        <li><strong>Model:</strong> ${contact.model}</li>
        <li><strong>Rental Type:</strong> ${contact.rentalType}</li>
        <li><strong>Price per Hour/Day:</strong> ₹${contact.pricePerHour}</li>
        <li><strong>Rental Start Date:</strong> ${contact.date}</li>
        ${contact.rentalType === "day" ? `<li><strong>Return Date:</strong> ${contact.returnDate}</li>` : `<li><strong>Rental Hours:</strong> ${contact.rentalHours}</li>`}
      </ul>
      <p><strong>Additional Message:</strong><br/>${contact.message || "No additional notes."}</p>
      <p><strong>ID Proof submitted:</strong> ${contact.idProof}</p>
      <p>Regards,<br/>Santosh Yadav</p>
    `,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log("Message sent:", info.messageId);
  } catch (error) {
    console.error("Error sending mail:", error);
    throw error;
  }
};
