import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';

function Checkout() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!address || !phone) {
      setError('Address aur phone zaroori hain');
      return;
    }

    try {
      const items = cartItems.map((item) => ({
        medicine: item._id,
        name: item.name,
        price: item.price,
        quantity: item.quantity
      }));

      await axios.post(
        'http://localhost:5000/api/orders',
        { items, totalAmount: cartTotal, address, phone },
        { withCredentials: true }
      );

      setSuccess(true);
      clearCart();

      setTimeout(() => navigate('/'), 2000);

    } catch (err) {
      setError(err.response?.data?.error || 'Order place nahi ho saka');
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-mint flex flex-col items-center justify-center gap-3">
        <h1 className="font-display text-3xl text-teal">Order successful! ✅</h1>
        <p className="font-body text-charcoal/60">Aap ko homepage pe le ja rahe hain...</p>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-warmwhite flex flex-col items-center justify-center gap-4">
        <p className="font-display text-2xl text-charcoal">Aap ka cart khaali hai</p>
        <Link to="/" className="text-teal font-body hover:underline">Shopping shuru karein</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-warmwhite">

      <nav className="bg-warmwhite border-b border-teal/10 px-6 py-4">
        <Link to="/" className="font-display text-2xl text-teal font-semibold">MediCare</Link>
      </nav>

      <div className="max-w-2xl mx-auto px-6 py-10">
        <h1 className="font-display text-3xl text-charcoal mb-8">Checkout</h1>

        {/* Order Summary */}
        <div className="bg-mint rounded-xl p-6 mb-8">
          <h2 className="font-display text-lg text-charcoal mb-4">Order Summary</h2>
          {cartItems.map((item) => (
            <div key={item._id} className="flex justify-between font-body text-sm text-charcoal/70 mb-2">
              <span>{item.name} × {item.quantity}</span>
              <span className="font-mono">Rs. {item.price * item.quantity}</span>
            </div>
          ))}
          <div className="border-t border-teal/20 mt-3 pt-3 flex justify-between font-body font-semibold text-charcoal">
            <span>Total</span>
            <span className="font-mono text-teal">Rs. {cartTotal}</span>
          </div>
        </div>

        {/* Delivery Form */}
        <form onSubmit={handleSubmit} className="bg-warmwhite border border-teal/10 rounded-xl p-6 flex flex-col gap-4">
          <h2 className="font-display text-lg text-charcoal mb-2">Delivery Details</h2>

          <div>
            <label className="font-body text-sm text-charcoal/70 mb-1 block">Address</label>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              rows="3"
              className="w-full border border-charcoal/15 rounded-lg px-4 py-2.5 font-body text-sm focus:outline-none focus:ring-2 focus:ring-teal/40 focus:border-teal transition"
            />
          </div>

          <div>
            <label className="font-body text-sm text-charcoal/70 mb-1 block">Phone Number</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full border border-charcoal/15 rounded-lg px-4 py-2.5 font-body text-sm focus:outline-none focus:ring-2 focus:ring-teal/40 focus:border-teal transition"
            />
          </div>

          {error && <p className="text-coral text-sm font-body text-center">{error}</p>}

          <button
            type="submit"
            className="bg-amber text-white py-3 rounded-lg font-body font-medium mt-2 hover:bg-amber/90 transition"
          >
            Order Confirm Karein — Rs. {cartTotal}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Checkout;