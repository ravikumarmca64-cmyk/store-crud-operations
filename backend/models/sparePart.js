// Not a Mongoose model anymore.
// We just export field definition for future use (optional).

const SparePart = {
    id: Number,
    name: String,
    category: String,
    price: Number,
    stock: Number,
    supplier: String,
};

module.exports = SparePart;
