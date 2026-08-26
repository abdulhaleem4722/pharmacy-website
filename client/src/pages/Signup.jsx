import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        'http://localhost:5000/api/auth/signup',
        { name, email, password }
      );
      setMessage(response.data.message);
      setTimeout(() => navigate('/login'), 1000);
    } catch (error) {
      setMessage(error.response?.data?.error || 'Kuch ghalat ho gaya');
    }
  };

  return (
    <div className="min-h-screen bg-mint flex items-center justify-center px-4">
      <div className="w-full max-w-md">

        <div className="text-center mb-8">
          <h1 className="font-display text-4xl text-teal font-semibold">
            MediCare
          </h1>
          <p className="font-body text-sm text-charcoal/60 mt-1">
            Apki sehat, humari zimmedari
          </p>
        </div>

        <div className="bg-warmwhite rounded-2xl shadow-xl p-8 border border-teal/10">
          <h2 className="font-display text-2xl text-charcoal mb-6">
            Account banayein
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="font-body text-sm text-charcoal/70 mb-1 block">
                Naam
              </label>
              <input
                type="text"
                placeholder="Aap ka naam"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-charcoal/15 rounded-lg px-4 py-2.5 font-body text-sm focus:outline-none focus:ring-2 focus:ring-teal/40 focus:border-teal transition"
              />
            </div>

            <div>
              <label className="font-body text-sm text-charcoal/70 mb-1 block">
                Email
              </label>
              <input
                type="email"
                placeholder="aap@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-charcoal/15 rounded-lg px-4 py-2.5 font-body text-sm focus:outline-none focus:ring-2 focus:ring-teal/40 focus:border-teal transition"
              />
            </div>

            <div>
              <label className="font-body text-sm text-charcoal/70 mb-1 block">
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-charcoal/15 rounded-lg px-4 py-2.5 font-body text-sm focus:outline-none focus:ring-2 focus:ring-teal/40 focus:border-teal transition"
              />
            </div>

            <button
              type="submit"
              className="bg-teal text-white py-2.5 rounded-lg font-body font-medium mt-2 hover:bg-teal/90 transition"
            >
              Signup
            </button>

            {message && (
              <p className="text-center text-sm font-body text-coral">
                {message}
              </p>
            )}
          </form>

          <p className="text-center font-body text-sm text-charcoal/60 mt-6">
            Pehle se account hai? <Link to="/login" className="text-amber font-medium">Login karein</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup;