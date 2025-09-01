const FormEntry = require("../models/Form");

// POST - Create new form entry
exports.createFormEntry = async (req, res) => {
  try {
    const formEntry = new FormEntry(req.body);
    await formEntry.save();
    res.status(201).json({
      success: true,
      message: "Form submitted successfully",
      data: formEntry,
    });
  } catch (error) {
    console.error("Error creating form entry:", error);
    res.status(400).json({
      success: false,
      message: "Error submitting form",
      error: error.message,
    });
  }
};

// GET - Fetch all form entries (for admin)
exports.getFormEntries = async (req, res) => {
  try {
    const formEntries = await FormEntry.find().sort({ createdAt: -1 }); // latest first
    res.status(200).json({
      success: true,
      count: formEntries.length,
      data: formEntries,
    });
  } catch (error) {
    console.error("Error fetching form entries:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching form entries",
      error: error.message,
    });
  }
};
