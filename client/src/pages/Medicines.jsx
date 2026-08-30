import { useState, useEffect } from 'react';
import axios from 'axios';
import AdminLayout from '../components/AdminLayout';
import AddMedicineModal from '../components/AddMedicineModal';

function Medicines() {
    const [medicines, setMedicines] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingMedicine, setEditingMedicine] = useState(null);

    const fetchMedicines = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/medicines');
            setMedicines(response.data);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMedicines();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm('Kya aap sure hain?')) return;
        try {
            await axios.delete(`http://localhost:5000/api/medicines/${id}`, { withCredentials: true });
            fetchMedicines();
        } catch (error) {
            alert(error.response?.data?.error || 'Delete nahi ho saka');
        }
    };

    return (
        <AdminLayout>
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="font-display text-3xl text-charcoal">Medicines</h1>
                    <p className="font-body text-charcoal/60 text-sm mt-1">
                        {medicines.length} medicines total
                    </p>
                </div>
                <button
                    onClick={() => setShowModal(true)}
                    className="bg-amber text-white px-5 py-2.5 rounded-lg font-body font-medium hover:bg-amber/90 transition"
                >
                    + Add Medicine
                </button>
            </div>

            <div className="bg-warmwhite rounded-2xl shadow-sm border border-teal/10 overflow-hidden">
                {loading ? (
                    <p className="p-8 text-center font-body text-charcoal/60">Loading...</p>
                ) : medicines.length === 0 ? (
                    <p className="p-8 text-center font-body text-charcoal/60">Koi medicine nahi hai</p>
                ) : (
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-teal/10 bg-mint/50">
                                <th className="text-left font-body text-xs uppercase tracking-wide text-charcoal/60 px-6 py-3">Name</th>
                                <th className="text-left font-body text-xs uppercase tracking-wide text-charcoal/60 px-6 py-3">Category</th>
                                <th className="text-left font-body text-xs uppercase tracking-wide text-charcoal/60 px-6 py-3">Price</th>
                                <th className="text-left font-body text-xs uppercase tracking-wide text-charcoal/60 px-6 py-3">Stock</th>
                                <th className="text-right font-body text-xs uppercase tracking-wide text-charcoal/60 px-6 py-3">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {medicines.map((med) => (
                                <tr key={med._id} className="border-b border-teal/5 last:border-0 hover:bg-mint/30 transition">
                                    <td className="px-6 py-4">
                                        <p className="font-body text-sm text-charcoal font-medium">{med.name}</p>
                                        {med.requiresPrescription && (
                                            <span className="inline-block mt-1 text-[10px] font-mono bg-coral/10 text-coral px-2 py-0.5 rounded">
                                                Rx REQUIRED
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="font-body text-sm text-charcoal/70">{med.category}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="font-mono text-sm text-charcoal">Rs. {med.price}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`font-mono text-sm ${med.stock < 10 ? 'text-coral font-medium' : 'text-charcoal'}`}>
                                            {med.stock}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button
                                            onClick={() => setEditingMedicine(med)}
                                            className="font-body text-sm text-teal hover:underline mr-4"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDelete(med._id)}
                                            className="font-body text-sm text-coral hover:underline"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>


            {(showModal || editingMedicine) && (
                <AddMedicineModal
                    medicine={editingMedicine}
                    onClose={() => {
                        setShowModal(false);
                        setEditingMedicine(null);
                    }}
                    onSuccess={() => {
                        setShowModal(false);
                        setEditingMedicine(null);
                        fetchMedicines();
                    }}
                />
            )}
        </AdminLayout>
    );
}

export default Medicines;