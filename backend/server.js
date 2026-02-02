const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config();

const db = require("./config/db");
const sparePartsRoutes = require("./routes/sparePartsRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/spareparts", sparePartsRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
