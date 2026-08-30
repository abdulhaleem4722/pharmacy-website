import { useState, useEffect } from 'react';
import axios from 'axios';

function AddMedicineModal({ onClose, onSuccess, medicine }) {
  const isEditMode = Boolean(medicine);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    stock: '',
    requiresPrescription: false
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (medicine) {
      setFormData({
        name: medicine.name || '',
        description: medicine.description || '',
        price: medicine.price || '',
        category: medicine.category || '',
        stock: medicine.stock || '',
        requiresPrescription: medicine.requiresPrescription || false
      });
    }
  }, [medicine]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditMode) {
        await axios.put(`http://localhost:5000/api/medicines/${medicine._id}`, formData, { withCredentials: true });
      } else {
        await axios.post('http://localhost:5000/api/medicines', formData, { withCredentials: true });
      }
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.error || 'Kuch ghalat ho gaya');
    }
  };

  return (
    <div className="fixed inset-0 bg-charcoal/40 flex items-center justify-center z-50 px-4">
      <div className="bg-warmwhite rounded-2xl shadow-xl w-full max-w-md p-8">
        <h2 className="font-display text-2xl text-charcoal mb-6">
          {isEditMode ? 'Medicine Edit Karein' : 'Naya Medicine Add Karein'}
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="font-body text-sm text-charcoal/70 mb-1 block">Naam</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-charcoal/15 rounded-lg px-4 py-2.5 font-body text-sm focus:outline-none focus:ring-2 focus:ring-teal/40 focus:border-teal transition"
            />
          </div>

          <div>
            <label className="font-body text-sm text-charcoal/70 mb-1 block">Description</label>
            <input
              type="text"
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full border border-charcoal/15 rounded-lg px-4 py-2.5 font-body text-sm focus:outline-none focus:ring-2 focus:ring-teal/40 focus:border-teal transition"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="font-body text-sm text-charcoal/70 mb-1 block">Price</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                className="w-full border border-charcoal/15 rounded-lg px-4 py-2.5 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-teal/40 focus:border-teal transition"
              />
            </div>
            <div>
              <label className="font-body text-sm text-charcoal/70 mb-1 block">Stock</label>
              <input
                type="number"
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                className="w-full border border-charcoal/15 rounded-lg px-4 py-2.5 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-teal/40 focus:border-teal transition"
              />
            </div>
          </div>

          <div>
            <label className="font-body text-sm text-charcoal/70 mb-1 block">Category</label>
            <input
              type="text"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full border border-charcoal/15 rounded-lg px-4 py-2.5 font-body text-sm focus:outline-none focus:ring-2 focus:ring-teal/40 focus:border-teal transition"
            />
          </div>

          <label className="flex items-center gap-2 font-body text-sm text-charcoal/70">
            <input
              type="checkbox"
              name="requiresPrescription"
              checked={formData.requiresPrescription}
              onChange={handleChange}
              className="accent-teal"
            />
            Prescription zaroori hai
          </label>

          {error && <p className="text-coral text-sm font-body text-center">{error}</p>}

          <div className="flex gap-3 mt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border border-charcoal/20 text-charcoal py-2.5 rounded-lg font-body font-medium hover:bg-charcoal/5 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-teal text-white py-2.5 rounded-lg font-body font-medium hover:bg-teal/90 transition"
            >
              {isEditMode ? 'Update Karein' : 'Add Karein'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddMedicineModal;