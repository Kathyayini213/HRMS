require("dotenv").config();

const express = require("express");
const cors = require("cors");
const app = express();

const teamRoutes = require("./routes/teamRoutes");

app.use(cors());
app.use(express.json());

const db = require("./models");


// Auth routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/employees", require("./routes/employeeRoutes"));
app.use("/api/teams", teamRoutes);

db.sequelize.sync();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});