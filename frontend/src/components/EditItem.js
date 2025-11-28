import React, { useState } from "react";
import { updateItem } from "../api/items";

function EditItem({ item, onClose, onSave }) {
  const [name, setName] = useState(item.name);
  const [category, setCategory] = useState(item.category);
  const [quantity, setQuantity] = useState(item.quantity);
  const [costPrice, setCostPrice] = useState(item.cost_price);
  const [sellingPrice, setSellingPrice] = useState(item.selling_price);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateItem(item.id, {
      name,
      category,
      quantity,
      cost_price: costPrice,
      selling_price: sellingPrice,
    });
    onSave();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6 relative">
        <button onClick={onClose} className="absolute top-3 right-3 text-gray-500 hover:text-gray-700">✖</button>
        <h2 className="text-lg font-semibold mb-4">✏️ Edit Item</h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input value={name} onChange={e => setName(e.target.value)} required className="w-full p-2 border rounded"/>
          <input value={category} onChange={e => setCategory(e.target.value)} required className="w-full p-2 border rounded"/>
          <input type="number" value={quantity} onChange={e => setQuantity(Number(e.target.value))} required className="w-full p-2 border rounded"/>
          <input type="number" value={costPrice} onChange={e => setCostPrice(Number(e.target.value))} required className="w-full p-2 border rounded"/>
          <input type="number" value={sellingPrice} onChange={e => setSellingPrice(Number(e.target.value))} required className="w-full p-2 border rounded"/>
          <button type="submit" className="bg-yellow-400 text-white px-4 py-2 rounded hover:bg-yellow-500">Save Changes</button>
        </form>
      </div>
    </div>
  );
}

export default EditItem;
