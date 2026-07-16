const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const routes = require("./routes");
const authRoutes = require("./routes/authRoutes");

app.use("/", routes);
app.use("/api/auth", authRoutes);

module.exports = app;