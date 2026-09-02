import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:5000/api/orders/my-orders', { withCredentials: true })
      .then((res) => setOrders(res.data))
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }, []);

  const statusColors = {
    pending: 'bg-amber/10 text-amber',
    confirmed: 'bg-teal/10 text-teal',
    delivered: 'bg-mint text-teal'
  };

  return (
    <div className="min-h-screen bg-warmwhite">

      <nav className="bg-warmwhite border-b border-teal/10 px-6 py-4">
        <Link to="/" className="font-display text-2xl text-teal font-semibold">MediCare</Link>
      </nav>

      <div className="max-w-3xl mx-auto px-6 py-10">
        <h1 className="font-display text-3xl text-charcoal mb-8">Mere Orders</h1>

        {loading ? (
          <p className="font-body text-charcoal/60">Loading...</p>
        ) : orders.length === 0 ? (
          <div className="text-center py-16">
            <p className="font-body text-charcoal/60 mb-3">Koi order nahi hai abhi tak</p>
            <Link to="/" className="text-teal font-body hover:underline">Shopping shuru karein</Link>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {orders.map((order) => (
              <div
                key={order._id}
                className="bg-warmwhite border border-teal/10 rounded-xl p-6"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="font-body text-xs text-charcoal/50">Order ID</p>
                    <p className="font-mono text-sm text-charcoal">{order._id}</p>
                  </div>
                  <span className={`text-xs font-body font-medium px-3 py-1 rounded-full capitalize ${statusColors[order.status]}`}>
                    {order.status}
                  </span>
                </div>

                <div className="border-t border-teal/10 pt-4 flex flex-col gap-1">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex justify-between font-body text-sm text-charcoal/70">
                      <span>{item.name} × {item.quantity}</span>
                      <span className="font-mono">Rs. {item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-teal/10 mt-3 pt-3 flex justify-between font-body font-semibold text-charcoal">
                  <span>Total</span>
                  <span className="font-mono text-teal">Rs. {order.totalAmount}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyOrders;