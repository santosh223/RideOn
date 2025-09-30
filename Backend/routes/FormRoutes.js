const express = require("express");
const routes = express.Router();


const {submitContactForm} = require("../controller/ContactFormController")
routes.post("/contactForm", submitContactForm);

module.exports = routes;