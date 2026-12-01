
const Donation = require("../models/Donation");

exports.createDonation = async (req, res, next) => {
  try {
    const { foodName, quantity, description, location, expiryDate } = req.body;

    if (!foodName || !quantity || !location || !expiryDate) {
      return res.status(400).json({
        message: "Please provide all required fields"
      });
    }

    const donation = await Donation.create({
      foodName,
      quantity,
      description,
      location,
      expiryDate,
      donor: req.body.donor
    });

    res.status(201).json({
      message: "Food donation created successfully",
      donation
    });
  } catch (error) {
    next(error);
  }
};

// READ all donations
exports.getDonations = async (req, res, next) => {
  try {
    const donations = await Donation.find()
      .populate("donor", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(donations);
  } catch (error) {
    next(error);
  }
};

exports.getDonationById = async (req, res, next) => {
  try {
    const donation = await Donation.findById(req.params.id);

    if (!donation) {
      return res.status(404).json({
        message: "Donation not found"
      });
    }

    res.status(200).json(donation);
  } catch (error) {
    next(error);
  }
};

exports.updateDonation = async (req, res, next) => {
  try {
    const allowed = [
      "foodName",
      "quantity",
      "description",
      "location",
      "expiryDate",
      "status"
    ];

    const updates = {};

    for (const key of allowed) {
      if (req.body[key] !== undefined) {
        updates[key] = req.body[key];
      }
    }

    const donation = await Donation.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    if (!donation) {
      return res.status(404).json({
        message: "Donation not found"
      });
    }

    res.status(200).json({
      message: "Donation updated successfully",
      donation
    });
  } catch (error) {
    next(error);
  }
};

exports.deleteDonation = async (req, res, next) => {
  try {
    const donation = await Donation.findByIdAndDelete(req.params.id);

    if (!donation) {
      return res.status(404).json({
        message: "Donation not found"
      });
    }

    res.status(200).json({
      message: "Donation deleted successfully"
    });
  } catch (error) {
    next(error);
  }
};
