import React, { useState, useEffect } from "react";

const SparePartForm = ({ onSubmit, initialData, onCancel }) => {
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    supplier: "",
  });

  // 1. CLEAN RESET LOGIC: Correctly synchronizes local state with parent prop.
  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({ name: "", category: "", price: "", stock: "", supplier: "" });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      // Ensure numerical conversion for backend API
      price: parseFloat(formData.price || 0), 
      stock: parseInt(formData.stock || 0, 10),
    });
  };

  // Shared classes for consistent, modern styling
  const labelClass = "block text-sm font-semibold text-slate-700 mb-1";
  const inputClass =
    "w-full h-11 p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all shadow-inner text-slate-800 placeholder-slate-400 disabled:bg-slate-50 disabled:cursor-not-allowed";

  return (
    <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden mb-8">
      
      {/* HEADER: Harmonized with the List Component's Header style */}
      <div className="px-6 py-4 border-b border-slate-200 bg-white flex justify-between items-center">
        <h3 className="text-xl font-extrabold text-slate-800">
          {initialData ? "✏️ Edit Spare Part" : "✨ Add New Spare Part"}
        </h3>
      </div>
      
      <form onSubmit={handleSubmit} className="p-6 sm:p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Part Name */}
          <div className="lg:col-span-2">
            <label className={labelClass} htmlFor="name">Part Name</label>
            <input
              id="name"
              name="name"
              className={inputClass}
              placeholder="e.g. Brake Pad Kit"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          {/* Category */}
          <div className="lg:col-span-1">
            <label className={labelClass} htmlFor="category">Category</label>
            <input
              id="category"
              name="category"
              className={inputClass}
              placeholder="e.g. Brakes"
              value={formData.category}
              onChange={handleChange}
              required
            />
          </div>

          {/* Supplier */}
          <div>
            <label className={labelClass} htmlFor="supplier">Supplier</label>
            <input
              id="supplier"
              name="supplier"
              className={inputClass}
              placeholder="e.g. Bosch"
              value={formData.supplier}
              onChange={handleChange}
            />
          </div>

          {/* Price (Using Indigo focus color) */}
          <div>
            <label className={labelClass} htmlFor="price">Price (₹)</label>
            <div className="relative">
              <span className="absolute left-3 top-3 text-slate-500">₹</span>
              <input
                id="price"
                name="price"
                type="number"
                step="0.01"
                className={`${inputClass} pl-8`}
                placeholder="0.00"
                value={formData.price}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Stock Qty */}
          <div>
            <label className={labelClass} htmlFor="stock">Stock Qty</label>
            <input
              id="stock"
              name="stock"
              type="number"
              className={inputClass}
              placeholder="0"
              value={formData.stock}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        {/* Action Buttons: Indigo theme for primary action */}
        <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-end pt-6 border-t border-slate-200">
          {initialData && onCancel && ( 
            <button
              type="button"
              onClick={onCancel}
              className="px-6 h-11 rounded-lg border border-slate-300 text-slate-600 font-medium hover:bg-slate-100 hover:text-slate-800 transition shadow-sm"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            // Primary button uses Indigo color
            className="px-6 h-11 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 active:bg-indigo-800 transition shadow-lg shadow-indigo-500/30"
          >
            {initialData ? "Update Item" : "Save Item"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default SparePartForm;