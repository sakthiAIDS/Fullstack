const Donation = require("../models/Donation");
exports.createDonation = async (req, res, next) => {
  try {
    const donation = await Donation.create(req.body);
    res.status(201).json({
      message: "Food donation created successfully",
      donation
    });
  } catch (error) {
    res.status(500).json({
      message: "Donation failed"
    });
  }
};
exports.getDonations = async (req, res, next) => {
  try {
    const donations = await Donation.find();
    res.status(200).json(donations);
  } catch (error) {
    res.status(500).json({
      message: "Unable to get donations"
    });
  }
};
exports.getDonationById = async (req, res, next) => {
  try {
    const donation = await Donation.findById(req.params.id);

    res.status(200).json(donation);

  } catch (error) {
    res.status(500).json({
      message: "Unable to find donation"
    });
  }
};
exports.updateDonation = async (req, res, next) => {
  try {
    const donation = await Donation.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json({
      message: "Donation updated successfully",
      donation
    });

  } catch (error) {
    res.status(500).json({
      message: "Unable to update donation"
    });
  }
};
exports.deleteDonation = async (req, res, next) => {
  try {
    const donation = await Donation.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Donation deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: "Unable to delete donation"
    });
  }
};
