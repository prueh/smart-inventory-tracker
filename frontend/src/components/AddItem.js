import React, { useState } from "react";
import { addItem } from "../api/items";
import "./AddItem.css"; // ✅ plain CSS

function AddItem({ onItemAdded }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [quantity, setQuantity] = useState(0);
  const [costPrice, setCostPrice] = useState(0);
  const [sellingPrice, setSellingPrice] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addItem({
        name,
        category,
        quantity,
        cost_price: costPrice,
        selling_price: sellingPrice,
      });
      onItemAdded();
      setName("");
      setCategory("");
      setQuantity(0);
      setCostPrice(0);
      setSellingPrice(0);
    } catch (err) {
      console.error("Error adding item:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="add-item-form">
      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Quantity"
        value={quantity}
        onChange={(e) => setQuantity(Number(e.target.value))}
        required
      />
      <input
        type="number"
        placeholder="Cost Price"
        value={costPrice}
        onChange={(e) => setCostPrice(Number(e.target.value))}
        required
      />
      <input
        type="number"
        placeholder="Selling Price"
        value={sellingPrice}
        onChange={(e) => setSellingPrice(Number(e.target.value))}
        required
      />
      <button type="submit" disabled={loading}>
        {loading ? "Adding..." : "Add Item"}
      </button>
    </form>
  );
}

export default AddItem;
