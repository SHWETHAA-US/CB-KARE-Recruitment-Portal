
const express = require("express");
const router = express.Router();

const {
  submitApplication,
  getApplications,
  updateApplicationStatus,
  updateApplicationNotes,
} = require("../controllers/applicationController");

const protectAdmin = require("../middleware/authMiddleware");

// Public route - Students can submit applications
router.post("/submit", submitApplication);

// Admin-only route - View all applications
router.get("/", protectAdmin, getApplications);

// Admin-only route - Update application status
router.patch("/:id/status", protectAdmin, updateApplicationStatus);

// Admin-only route - Add or update application notes
router.patch("/:id/notes", protectAdmin, updateApplicationNotes);

module.exports = router;
