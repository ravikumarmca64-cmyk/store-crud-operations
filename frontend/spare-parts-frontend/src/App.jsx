// src/App.jsx (FIXED SEARCH LOGIC)

import React, { useEffect, useState, useMemo } from "react";
import Navbar from "./components/Navbar.jsx";
import SparePartsList from "./components/SparePartsList.jsx";
import SparePartForm from "./components/SparePartForm.jsx";
import { getSpareParts, addSparePart, updateSparePart, deleteSparePart } from "./api.js";

function App() {
  const [parts, setParts] = useState([]);
  const [editingPart, setEditingPart] = useState(null);
  const [searchTerm, setSearchTerm] = useState(""); // <-- STEP 1: NEW Search State

  // Function to fetch parts from the API (Your original logic, which is correct)
  const fetchParts = async () => {
    try {
      const res = await getSpareParts();
      setParts(res.data);
    } catch (error) {
      console.error("Failed to fetch spare parts:", error);
    }
  };

  useEffect(() => {
    fetchParts();
  }, []);

  const handleAddOrUpdate = async (part) => {
    try {
      if (editingPart) {
        await updateSparePart(editingPart.id, part);
        setEditingPart(null);
      } else {
        await addSparePart(part);
      }
      fetchParts();
    } catch (error) {
      console.error("Failed to add/update part:", error);
    }
  };

  const handleEdit = (part) => setEditingPart(part);

  const handleDelete = async (id) => {
    try {
      await deleteSparePart(id);
      if (editingPart && editingPart.id === id) {
        setEditingPart(null);
      }
      fetchParts();
    } catch (error) {
      console.error("Failed to delete part:", error);
    }
  };

  const handleCancel = () => setEditingPart(null);

  // --- STEP 2: Filter Logic using useMemo for efficiency ---
  const filteredParts = useMemo(() => {
    if (!searchTerm) {
      return parts;
    }

    const lowercasedSearch = searchTerm.toLowerCase();

    return parts.filter(part =>
      // Check if any searchable field includes the search term
      (part.name || '').toLowerCase().includes(lowercasedSearch) ||
      (part.category || '').toLowerCase().includes(lowercasedSearch) ||
      (part.supplier || '').toLowerCase().includes(lowercasedSearch)
    );
  }, [parts, searchTerm]); // <-- Dependencies are crucial for re-filtering

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-8">
          Spare Parts Inventory Management
        </h1>

        <div className="mb-8">
          <SparePartForm
            onSubmit={handleAddOrUpdate}
            initialData={editingPart}
            onCancel={handleCancel}
          />
        </div>

        {/* --- STEP 3 & 4: Pass the correct props to the list component --- */}
        <SparePartsList 
          parts={filteredParts} // <-- Pass the filtered list
          onEdit={handleEdit} 
          onDelete={handleDelete} 
          searchTerm={searchTerm} // <-- Pass the current search term
          onSearchChange={setSearchTerm} // <-- Pass the state setter
        />
      </div>
    </div>
  );
}

export default App;