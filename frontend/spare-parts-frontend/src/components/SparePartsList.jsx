// src/components/SparePartsList.jsx (IMPROVED DESIGN)

import React from "react";

// Helper function to determine the stock badge style (remains the same)
const getStockBadge = (stock) => {
  if (stock <= 3) {
    return { text: "Low Stock", color: "bg-red-100 text-red-800" };
  } else if (stock <= 15) {
    return { text: "Normal", color: "bg-yellow-100 text-yellow-800" };
  } else {
    return { text: "Abundant", color: "bg-emerald-100 text-emerald-800" };
  }
};

// Accept new props: searchTerm and onSearchChange
const SparePartsList = ({ parts, onEdit, onDelete, searchTerm, onSearchChange }) => (
  <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden flex flex-col">
    
    <div className="px-6 py-4 border-b border-slate-200 bg-white flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      
      <h3 className="text-xl font-extrabold text-slate-800">📦 Inventory Status</h3>

      {/* --- Search Input Field (IMPROVED DESIGN) --- */}
      {/* Increased width (sm:w-80) and added subtle background (bg-slate-50) */}
      <div className="w-full sm:w-80 relative">
        <input
          type="text"
          placeholder="Search name, category, or supplier..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full p-2.5 pl-10 border border-slate-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 text-sm shadow-sm transition bg-slate-50 placeholder-slate-500"
        />
        {/* Simple Magnifying Glass Icon */}
        <span className="absolute left-3 top-2.5 text-slate-400">🔍</span>
      </div>
      
      {/* --- Item Count Badge (IMPROVED DESIGN) --- */}
      {/* Changed to an outlined, subtle indigo pill with clearer text */}
      <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-bold bg-indigo-50 text-indigo-700 border border-indigo-300">
        {parts.length} Parts Displayed
      </span>
    </div>

    {/* ... (Rest of the table structure remains the same) ... */}
    
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-slate-100">
        <thead className="bg-slate-50">
          <tr>
            {["Name", "Category", "Price", "Stock", "Supplier", "Actions"].map((header) => (
              <th
                key={header}
                className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider whitespace-nowrap"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-slate-100">
          {parts.map((part) => {
            const stockStatus = getStockBadge(part.stock);
            
            return (
              <tr 
                key={part.id} 
                className="hover:bg-blue-50/50 transition duration-200 group"
              >
                {/* Name & ID */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-bold text-slate-900">{part.name}</div>
                  <div className="text-xs text-slate-400">ID: {part.id}</div>
                </td>
                
                {/* Category Badge */}
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-200">
                    {part.category}
                  </span>
                </td>
                
                {/* Price (Highlighted) */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-3 py-1 text-sm font-bold bg-emerald-50 text-emerald-700 rounded-lg">
                    ₹{Number(part.price).toFixed(2)}
                  </span>
                </td>
                
                {/* Stock Badge (Conditional Styling) */}
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${stockStatus.color}`}>
                    {part.stock} ({stockStatus.text})
                  </span>
                </td>
                
                {/* Supplier */}
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                  {part.supplier || <span className="text-slate-400">— N/A —</span>}
                </td>
                
                {/* Actions */}
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <div className="flex gap-2"> 
                    <button
                      onClick={() => onEdit(part)}
                      className="text-indigo-600 hover:text-indigo-800 font-medium transition duration-150 transform hover:scale-105"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(part.id)}
                      className="text-red-600 hover:text-red-800 font-medium transition duration-150 transform hover:scale-105"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>

    {/* Empty State */}
    {parts.length === 0 && (
      <div className="p-16 text-center flex flex-col items-center justify-center text-slate-400 bg-slate-50/70 border-t border-slate-200">
        <div className="text-5xl mb-4 text-slate-300">🔎</div>
        <p className="text-xl font-semibold text-slate-600">No matching spare parts found</p>
        <p className="text-md mt-1 text-slate-500">Try adjusting your search criteria.</p>
      </div>
    )}
  </div>
);

export default SparePartsList;