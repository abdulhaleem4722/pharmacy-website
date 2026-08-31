import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

function Cart() {
  const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-warmwhite flex flex-col items-center justify-center gap-4">
        <p className="font-display text-2xl text-charcoal">Aap ka cart khaali hai</p>
        <Link to="/" className="text-teal font-body hover:underline">
          Shopping shuru karein
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-warmwhite">

      <nav className="bg-warmwhite border-b border-teal/10 px-6 py-4">
        <Link to="/" className="font-display text-2xl text-teal font-semibold">MediCare</Link>
      </nav>

      <div className="max-w-3xl mx-auto px-6 py-10">
        <h1 className="font-display text-3xl text-charcoal mb-8">Aap ka Cart</h1>

        <div className="flex flex-col gap-4 mb-8">
          {cartItems.map((item) => (
            <div
              key={item._id}
              className="bg-warmwhite border border-teal/10 rounded-xl p-5 flex items-center justify-between"
            >
              <div>
                <h3 className="font-body text-sm font-semibold text-charcoal">{item.name}</h3>
                <p className="font-mono text-sm text-teal mt-1">Rs. {item.price}</p>
              </div>

              <div className="flex items-center gap-6">
                <div className="flex items-center border border-charcoal/15 rounded-lg">
                  <button
                    onClick={() => updateQuantity(item._id, Math.max(1, item.quantity - 1))}
                    className="px-3 py-1 font-body text-charcoal hover:bg-mint transition"
                  >
                    −
                  </button>
                  <span className="font-mono text-sm px-4">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item._id, item.quantity + 1)}
                    className="px-3 py-1 font-body text-charcoal hover:bg-mint transition"
                  >
                    +
                  </button>
                </div>

                <span className="font-mono text-sm text-charcoal w-20 text-right">
                  Rs. {item.price * item.quantity}
                </span>

                <button
                  onClick={() => removeFromCart(item._id)}
                  className="font-body text-sm text-coral hover:underline"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-mint rounded-xl p-6 flex items-center justify-between">
          <span className="font-display text-xl text-charcoal">Total</span>
          <span className="font-mono text-2xl text-teal font-semibold">Rs. {cartTotal}</span>
        </div>

        <button
          onClick={() => navigate('/checkout')}
          className="w-full bg-amber text-white py-3 rounded-lg font-body font-medium mt-6 hover:bg-amber/90 transition"
        >
          Checkout Karein
        </button>
      </div>
    </div>
  );
}

export default Cart;