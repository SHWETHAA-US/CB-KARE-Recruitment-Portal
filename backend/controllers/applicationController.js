
const Application = require("../models/Application");

// Submit student application
const submitApplication = async (req, res) => {
  try {
    const {
      fullName,
      registerNumber,
      year,
      institutionalEmail,
      phoneNumber,
      department,
      section,
      primaryRole,
      secondaryRole,
      domains,
      skills,
      reason,
      portfolioUrl,
    } = req.body;

    // Check required fields
    if (
      !fullName ||
      !registerNumber ||
      !year ||
      !institutionalEmail ||
      !phoneNumber ||
      !department ||
      !section ||
      !primaryRole ||
      !reason
    ) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields.",
      });
    }

    // Validate year
    if (!["1st Year", "2nd Year"].includes(year)) {
      return res.status(400).json({
        success: false,
        message: "Only 1st and 2nd Year students can apply.",
      });
    }

    // Check domain selection
    if (!Array.isArray(domains) || domains.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please select at least one domain.",
      });
    }

    // Check duplicate registration number
    const existingApplication = await Application.findOne({
      registerNumber: registerNumber.trim(),
    });

    if (existingApplication) {
      return res.status(409).json({
        success: false,
        message: "An application with this register number already exists.",
      });
    }

    // Create application
    const application = await Application.create({
      fullName,
      registerNumber,
      year,
      institutionalEmail,
      phoneNumber,
      department,
      section,
      primaryRole,
      secondaryRole,
      domains,
      skills,
      reason,
      portfolioUrl,
    });

    return res.status(201).json({
      success: true,
      message: "Application submitted successfully!",
      application,
    });
  } catch (error) {
    console.error("Application Submission Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to submit application.",
    });
  }
};


 // Get all student applications (Admin only)
const getApplications = async (req, res) => {
  try {
    const applications = await Application.find()
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: applications.length,
      applications,
    });
  } catch (error) {
    console.error("Fetch Applications Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch applications.",
    });
  }
};


 // Update application status (Admin only)
const updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const { id } = req.params;

    // Validate status
    const allowedStatuses = ["Pending", "Shortlisted", "Rejected"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application status.",
      });
    }

    // Update application
    const application = await Application.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    );

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Application status updated successfully.",
      application,
    });
  } catch (error) {
    console.error("Status Update Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update application status.",
    });
  }
};


 // Add or update admin notes (Admin only)
const updateApplicationNotes = async (req, res) => {
  try {
    const { notes } = req.body;
    const { id } = req.params;

    if (typeof notes !== "string") {
      return res.status(400).json({
        success: false,
        message: "Notes must be a text value.",
      });
    }

    const application = await Application.findByIdAndUpdate(
      id,
      { notes: notes.trim() },
      { new: true, runValidators: true }
    );

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Admin notes updated successfully.",
      application,
    });
  } catch (error) {
    console.error("Notes Update Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update admin notes.",
    });
  }
};


module.exports = {
  submitApplication,
  getApplications,
  updateApplicationStatus,
  updateApplicationNotes,
};
