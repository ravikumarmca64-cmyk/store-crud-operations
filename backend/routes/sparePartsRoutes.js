const express = require("express");
const router = express.Router();

const {
    getSpareParts,
    getSparePartById,   // <-- ADD THIS
    addSparePart,
    updateSparePart,
    deleteSparePart
} = require("../controllers/sparePartsController");

router.get("/", getSpareParts);
router.get("/:id", getSparePartById);   // <-- ADD THIS ROUTE
router.post("/", addSparePart);
router.put("/:id", updateSparePart);
router.delete("/:id", deleteSparePart);

module.exports = router;
