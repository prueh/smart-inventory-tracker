import React, { useState } from "react";
import InventoryList from "./components/InventoryList";
import AddItem from "./components/AddItem";
import { Plus } from "lucide-react";
import "./App.css"; // ✅ import styles

function App() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");

  const handleRefresh = () => setRefreshTrigger((prev) => prev + 1);

  return (
    <div className="app-container">
      <div className="app-box">
        {/* Header */}
        <header className="app-header">
          <h1>📦 Smart Inventory Tracker</h1>
        </header>

        {/* Search Bar */}
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search items..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Main Content */}
        <main className="app-content">
          <InventoryList
            refreshTrigger={refreshTrigger}
            onEdit={handleRefresh}
            searchTerm={searchTerm}
          />

          {/* Add Item Button */}
          <div className="button-wrapper">
            <button
              onClick={() => setShowAddModal(true)}
              className="btn-primary"
            >
              <Plus size={18} />
              <span>Add Item</span>
            </button>
          </div>
        </main>

        {/* Modal */}
        {showAddModal && (
          <div className="modal-overlay">
            <div className="modal">
              <button
                onClick={() => setShowAddModal(false)}
                className="close-btn"
              >
                ✖
              </button>
              <h2>➕ Add New Item</h2>
              <AddItem
                onItemAdded={() => {
                  handleRefresh();
                  setShowAddModal(false);
                }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
