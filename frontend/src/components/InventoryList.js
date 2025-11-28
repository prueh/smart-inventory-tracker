import React, { useState, useEffect } from "react";
import { getItems, deleteItem, updateItem } from "../api/items";
import "./InventoryList.css"; // plain CSS

function InventoryList({ refreshTrigger, onEdit, searchTerm = "" }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [tempItem, setTempItem] = useState({});

  const fetchItems = async () => {
    try {
      setLoading(true);
      const response = await getItems();
      setItems(response.data);
    } catch (err) {
      console.error("Error fetching items:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, [refreshTrigger]);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      try {
        await deleteItem(id);
        fetchItems();
        if (onEdit) onEdit();
      } catch (err) {
        console.error("Delete error:", err);
      }
    }
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setTempItem({ ...item });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setTempItem({});
  };

  const saveEdit = async () => {
    try {
      await updateItem(editingId, tempItem);
      fetchItems();
      setEditingId(null);
      setTempItem({});
      if (onEdit) onEdit();
    } catch (err) {
      console.error("Update error:", err);
    }
  };

  const handleChange = (field, value) => {
    setTempItem({ ...tempItem, [field]: value });
  };

  // ✅ Safe filtering
  const filteredItems = items.filter((item) => {
    const name = item?.name ? item.name.toLowerCase() : "";
    const query = searchTerm ? searchTerm.toLowerCase() : "";
    return name.includes(query);
  });

  if (loading) return <p className="info-text">Loading...</p>;
  if (filteredItems.length === 0) return <p className="info-text">No items found.</p>;

  return (
    <div>
      {/* Desktop Table */}
      <div className="table-wrapper desktop-only">
        <table className="inventory-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Quantity</th>
              <th>Cost Price</th>
              <th>Selling Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredItems.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>
                  {editingId === item.id ? (
                    <input
                      value={tempItem.name || ""}
                      onChange={(e) => handleChange("name", e.target.value)}
                    />
                  ) : (
                    item.name
                  )}
                </td>
                <td className={item.quantity === 0 ? "out-of-stock" : ""}>
                  {editingId === item.id ? (
                    <input
                      type="number"
                      value={tempItem.quantity || 0}
                      onChange={(e) =>
                        handleChange("quantity", Number(e.target.value))
                      }
                    />
                  ) : (
                    item.quantity
                  )}
                </td>
                <td>
                  {editingId === item.id ? (
                    <input
                      type="number"
                      value={tempItem.cost_price || 0}
                      onChange={(e) =>
                        handleChange("cost_price", Number(e.target.value))
                      }
                    />
                  ) : (
                    `💲${item.cost_price}`
                  )}
                </td>
                <td>
                  {editingId === item.id ? (
                    <input
                      type="number"
                      value={tempItem.selling_price || 0}
                      onChange={(e) =>
                        handleChange("selling_price", Number(e.target.value))
                      }
                    />
                  ) : (
                    `💲${item.selling_price}`
                  )}
                </td>
                <td>
                  {editingId === item.id ? (
                    <>
                      <button className="btn save" onClick={saveEdit}>
                        Save
                      </button>
                      <button className="btn cancel" onClick={cancelEdit}>
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button className="btn edit" onClick={() => startEdit(item)}>
                        Edit
                      </button>
                      <button
                        className="btn delete"
                        onClick={() => handleDelete(item.id)}
                      >
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="mobile-only card-list">
        {filteredItems.map((item) => (
          <div key={item.id} className="card">
            {editingId === item.id ? (
              <>
                <input
                  value={tempItem.name || ""}
                  onChange={(e) => handleChange("name", e.target.value)}
                />
                <input
                  type="number"
                  value={tempItem.quantity || 0}
                  onChange={(e) =>
                    handleChange("quantity", Number(e.target.value))
                  }
                />
                <input
                  type="number"
                  value={tempItem.cost_price || 0}
                  onChange={(e) =>
                    handleChange("cost_price", Number(e.target.value))
                  }
                />
                <input
                  type="number"
                  value={tempItem.selling_price || 0}
                  onChange={(e) =>
                    handleChange("selling_price", Number(e.target.value))
                  }
                />
                <div className="button-group">
                  <button className="btn save" onClick={saveEdit}>
                    Save
                  </button>
                  <button className="btn cancel" onClick={cancelEdit}>
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <>
                <h3>{item.name}</h3>
                <p className={item.quantity === 0 ? "out-of-stock" : ""}>
                  Quantity: {item.quantity}
                </p>
                <p>
                  💲 {item.cost_price} / 💲 {item.selling_price}
                </p>
                <div className="button-group">
                  <button className="btn edit" onClick={() => startEdit(item)}>
                    Edit
                  </button>
                  <button
                    className="btn delete"
                    onClick={() => handleDelete(item.id)}
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default InventoryList;
