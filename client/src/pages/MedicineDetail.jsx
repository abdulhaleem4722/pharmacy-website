import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';

function MedicineDetail() {
    const { id } = useParams();
    const [medicine, setMedicine] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();

    useEffect(() => {
        axios.get(`http://localhost:5000/api/medicines/${id}`)
            .then((res) => setMedicine(res.data))
            .catch((err) => console.log(err))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center font-body text-charcoal">Loading...</div>;
    }

    if (!medicine) {
        return <div className="min-h-screen flex items-center justify-center font-body text-charcoal">Medicine nahi mili</div>;
    }

    return (
        <div className="min-h-screen bg-warmwhite">

            <nav className="bg-warmwhite border-b border-teal/10 px-6 py-4">
                <Link to="/" className="font-display text-2xl text-teal font-semibold">MediCare</Link>
            </nav>

            <div className="max-w-4xl mx-auto px-6 py-12">
                <Link to="/" className="font-body text-sm text-teal hover:underline mb-6 inline-block">
                    ← Wapas jayen
                </Link>

                <div className="grid md:grid-cols-2 gap-10 bg-warmwhite border-2 border-dashed border-teal/20 rounded-2xl p-8">

                    {/* Image placeholder */}
                    <div className="bg-mint rounded-xl h-64 flex items-center justify-center">
                        <span className="font-display text-5xl">💊</span>
                    </div>

                    {/* Info */}
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <h1 className="font-display text-3xl text-charcoal">{medicine.name}</h1>
                            {medicine.requiresPrescription && (
                                <span className="text-xs font-mono bg-coral/10 text-coral px-2 py-1 rounded">Rx REQUIRED</span>
                            )}
                        </div>

                        <p className="font-body text-sm text-charcoal/50 mb-1">{medicine.category}</p>
                        <p className="font-mono text-2xl text-teal font-semibold mb-4">Rs. {medicine.price}</p>

                        <p className="font-body text-sm text-charcoal/70 mb-6 leading-relaxed">
                            {medicine.description}
                        </p>

                        <p className="font-body text-xs text-charcoal/50 mb-6">
                            {medicine.stock > 0 ? `${medicine.stock} units available` : 'Stock khatam'}
                        </p>

                        {/* Quantity selector */}
                        <div className="flex items-center gap-4 mb-6">
                            <span className="font-body text-sm text-charcoal/70">Quantity:</span>
                            <div className="flex items-center border border-charcoal/15 rounded-lg">
                                <button
                                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                                    className="px-3 py-1.5 font-body text-charcoal hover:bg-mint transition"
                                >
                                    −
                                </button>
                                <span className="font-mono text-sm px-4">{quantity}</span>
                                <button
                                    onClick={() => setQuantity((q) => q + 1)}
                                    className="px-3 py-1.5 font-body text-charcoal hover:bg-mint transition"
                                >
                                    +
                                </button>
                            </div>
                        </div>

                        <button
                            onClick={() => addToCart(medicine, quantity)}
                            className="w-full bg-amber text-white py-3 rounded-lg font-body font-medium hover:bg-amber/90 transition"
                        >
                            Add to Cart — Rs. {medicine.price * quantity}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MedicineDetail;