const mongoose = require("mongoose");

const schema = new mongoose.Schema({
    employerId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
    },

    companyName: {
        type: String,
        required: true,
        trim: true,
    },

    industry: {
        type: String,
        required: true,
    },

    companySize: {
        type: String,
        required: true,
    },

    location: {
        type: String,
        required: true,
    },

    website: {
        type: String,
        required: true,
    },

    hrName: {
        type: String,
        required: true,
        trim: true,
    },

    email: {
        type: String,
        required: true,
        unique: true,
    },

    phoneNumber: {
        type: Number,
        required: true,
        unique: true,
    },

    foundedOn: {
        type: Date,
        required: true,
    },

    about: {
        type: String,
        required: true,
        trim: true,
    },

    impressions: {
        type: Number,
        default: 0
    }

},

    { timestamps: true }
);

module.exports = mongoose.model("CompanyProfile", schema);