const db = require("../config/db");
// Get all parts
exports.getSpareParts = (req, res) => {
    const sql = "SELECT * FROM spareparts";
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: err });
        res.json(results);
    });
};

// Add part
exports.addSparePart = (req, res) => {
    const { name, category, price, stock, supplier } = req.body;
    const sql = "INSERT INTO spareparts (name, category, price, stock, supplier) VALUES (?, ?, ?, ?, ?)";

    db.query(sql, [name, category, price, stock, supplier], (err, result) => {
        if (err) return res.status(500).json({ error: err });

        res.json({
            id: result.insertId,
            name,
            category,
            price,
            stock,
            supplier,
        });
    });
};

// Update part
exports.updateSparePart = (req, res) => {
    const { name, category, price, stock, supplier } = req.body;
    const sql = "UPDATE spareparts SET name=?, category=?, price=?, stock=?, supplier=? WHERE id=?";

    db.query(sql, [name, category, price, stock, supplier, req.params.id], (err) => {
        if (err) return res.status(500).json({ error: err });

        res.json({ message: "Updated successfully" });
    });
};

// Delete part
exports.deleteSparePart = (req, res) => {
    const sql = "DELETE FROM spareparts WHERE id=?";

    db.query(sql, [req.params.id], (err) => {
        if (err) return res.status(500).json({ error: err });

        res.json({ message: "Deleted successfully" });
    });
};

exports.getSparePartById = (req, res) => {
    const { id } = req.params;

    const query = "SELECT * FROM spareparts WHERE id = ?";
    db.query(query, [id], (err, results) => {
        if (err) {
            return res.status(500).json({ error: err });
        }
        if (results.length === 0) {
            return res.status(404).json({ message: "Spare part not found" });
        }
        res.json(results[0]);
    });
};
