
const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    registerNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    year: {
      type: String,
      required: true,
      enum: ["1st Year", "2nd Year"],
    },

    institutionalEmail: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    phoneNumber: {
      type: String,
      required: true,
      trim: true,
    },

    department: {
      type: String,
      required: true,
      trim: true,
    },

    section: {
      type: String,
      required: true,
      trim: true,
    },

    primaryRole: {
      type: String,
      required: true,
      trim: true,
    },

    secondaryRole: {
      type: String,
      default: "",
      trim: true,
    },

    domains: {
      type: [String],
      required: true,
      validate: {
        validator: (domains) => domains.length > 0,
        message: "Please select at least one domain",
      },
    },

    skills: {
      type: String,
      trim: true,
      default: "",
    },

    reason: {
      type: String,
      required: true,
      trim: true,
    },

    portfolioUrl: {
      type: String,
      trim: true,
      default: "",
    },

    status: {
      type: String,
      enum: ["Pending", "Shortlisted", "Rejected"],
      default: "Pending",
    },

    notes: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Application", applicationSchema);
