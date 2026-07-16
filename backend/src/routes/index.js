const express = require("express");
const { getHealth } = require("../controllers/HealthController");

const router = express.Router();

// Home Route
router.get("/", (req, res) => {
    res.send("🚀 Welcome to VaultPay Backend");
});

// Health Route
router.get("/health", getHealth);

module.exports = router;