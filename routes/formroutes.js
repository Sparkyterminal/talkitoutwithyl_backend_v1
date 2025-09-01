const express = require("express");
const router = express.Router();
const { createFormEntry, getFormEntries } = require("../controllers/form");


router.post("/", createFormEntry); // submit form
router.get("/", getFormEntries);   // admin fetch forms

module.exports = router;

