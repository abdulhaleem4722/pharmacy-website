import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

function Home() {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart, cartCount } = useCart();
  const { user, logout } = useAuth();

  useEffect(() => {
    axios.get('http://localhost:5000/api/medicines')
      .then((res) => setMedicines(res.data))
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }, []);

  const categories = [
    { name: 'Pain Relief', emoji: '💊' },
    { name: 'Fever', emoji: '🌡️' },
    { name: 'Antibiotics', emoji: '🧪' },
    { name: 'Vitamins', emoji: '🍊' },
  ];

  return (
    <div className="min-h-screen bg-warmwhite">

      {/* Navbar */}
      <nav className="bg-warmwhite border-b border-teal/10 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <h1 className="font-display text-2xl text-teal font-semibold">MediCare</h1>
        <input
          type="text"
          placeholder="Dawa dhoondein..."
          className="hidden md:block w-96 border border-charcoal/15 rounded-full px-5 py-2 font-body text-sm focus:outline-none focus:ring-2 focus:ring-teal/30"
        />

        <div className="flex items-center gap-6 font-body text-sm">
          <Link to="/cart" className="relative text-charcoal/70 hover:text-teal transition">
            🛒 Cart
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-coral text-white text-[10px] font-mono w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          {user ? (
            <div className="flex items-center gap-4">
              <Link to="/my-orders" className="text-charcoal/70 hover:text-teal transition">
                Welcome, {user.name}
              </Link>
              <button onClick={logout} className="text-coral hover:underline">
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="text-charcoal/70 hover:text-teal transition">
              Login
            </Link>
          )}
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-mint px-6 py-20 text-center">
        <h2 className="font-display text-4xl md:text-5xl text-charcoal font-medium mb-4">
          Apki sehat, <span className="text-teal">humari zimmedari</span>
        </h2>
        <p className="font-body text-charcoal/60 max-w-xl mx-auto">
          Trusted medicines, fast delivery, aapke ghar tak
        </p>
      </section>

      {/* Categories */}
      <section className="px-6 py-12 max-w-6xl mx-auto">
        <h3 className="font-display text-2xl text-charcoal mb-6">Categories</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <div
              key={cat.name}
              className="bg-mint/50 rounded-xl p-6 text-center cursor-pointer hover:bg-mint transition"
            >
              <div className="text-3xl mb-2">{cat.emoji}</div>
              <p className="font-body text-sm text-charcoal font-medium">{cat.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Medicines Grid */}
      <section className="px-6 py-12 max-w-6xl mx-auto">
        <h3 className="font-display text-2xl text-charcoal mb-6">Popular Medicines</h3>

        {loading ? (
          <p className="font-body text-charcoal/60">Loading...</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {medicines.map((med) => (
              <Link
                to={`/medicine/${med._id}`}
                key={med._id}
                className="bg-warmwhite border-2 border-dashed border-teal/20 rounded-xl p-5 hover:border-teal/40 transition block"
              >
                <div className="flex justify-between items-start mb-3">
                  <h4 className="font-body text-sm font-semibold text-charcoal">{med.name}</h4>
                  {med.requiresPrescription && (
                    <span className="text-[9px] font-mono bg-coral/10 text-coral px-1.5 py-0.5 rounded">Rx</span>
                  )}
                </div>
                <p className="font-body text-xs text-charcoal/50 mb-3 line-clamp-2">{med.description}</p>
                <div className="flex justify-between items-center">
                  <span className="font-mono text-sm text-teal font-semibold">Rs. {med.price}</span>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      addToCart(med, 1);
                    }}
                    className="bg-amber text-white text-xs font-body font-medium px-3 py-1.5 rounded-lg hover:bg-amber/90 transition"
                  >
                    Add
                  </button>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="bg-teal text-white/70 px-6 py-8 text-center font-body text-sm">
        © 2026 MediCare Pharmacy. Apki sehat, humari zimmedari.
      </footer>
    </div>
  );
}

export default Home;