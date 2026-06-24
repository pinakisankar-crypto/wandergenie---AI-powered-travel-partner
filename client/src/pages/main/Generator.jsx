import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Generator = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    destination: '',
    days: 3,
    budget: 'Medium',
    members: 1
  });
  const [itinerary, setItinerary] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const generatePlan = async (e) => {
    e.preventDefault();

    // 1. Check if user is logged in
    const token = localStorage.getItem('token');
    if (!token) {
      toast.error('⚠️ Please Sign In first to generate an itinerary!', {
        position: "top-right",
      });
      navigate('/login');
      return;
    }

    setLoading(true);
    setItinerary(null);

    try {
      const response = await fetch('http://localhost:5000/api/itinerary/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` // Passing the token
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (response.ok) {
        setItinerary(result.data);
        toast.success('✨ Magic! Your itinerary is ready.', {
          position: "top-right",
        });
      } else {
        // Handle token expiration or unauthorized errors
        if (response.status === 401) {
          toast.error('Session expired. Please login again.');
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          navigate('/login');
        } else {
          toast.error(result.message || 'Something went wrong');
        }
      }
    } catch (err) {
      toast.error('Failed to connect to the server. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  return (
      <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-indigo-500 selection:text-white relative overflow-hidden font-sans">

        {/* Background Decorative Glows */}
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-5xl mx-auto px-6 py-16 relative z-10">

          {/* Header */}
          <div className="text-center mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-medium uppercase tracking-wider">
              ✨ Next-Gen Travel Planner
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-500">
              Wander<span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">Genie</span>
            </h1>
            <p className="text-slate-400 text-base md:text-lg max-w-xl mx-auto font-light">
              AI-driven dynamic itineraries tailored to your budget, time, and preferences instantly.
            </p>
          </div>

          {/* Input Form Box */}
          <div className="bg-slate-900/40 backdrop-blur-xl border border-slate-800/80 p-8 rounded-2xl shadow-2xl mb-16">
            <form onSubmit={generatePlan} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

                <div className="md:col-span-2 space-y-2">
                  <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Where to go?</label>
                  <input
                      type="text" name="destination" required placeholder="e.g., Spiti Circuit, Ladakh"
                      onChange={handleChange} value={formData.destination}
                      className="w-full p-3.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/10 text-white outline-none transition-all placeholder:text-slate-600"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Duration (Days)</label>
                  <input
                      type="number" name="days" min="1" max="15" required
                      onChange={handleChange} value={formData.days}
                      className="w-full p-3.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/10 text-white outline-none transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Travelers</label>
                  <input
                      type="number" name="members" min="1" required
                      onChange={handleChange} value={formData.members}
                      className="w-full p-3.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/10 text-white outline-none transition-all"
                  />
                </div>

                <div className="md:col-span-2 space-y-2">
                  <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Budget Level</label>
                  <select
                      name="budget" onChange={handleChange} value={formData.budget}
                      className="w-full p-3.5 rounded-xl bg-slate-950 border border-slate-800 focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/10 text-slate-300 outline-none transition-all appearance-none cursor-pointer"
                  >
                    <option value="Low">🎒 Backpacker (Low Budget)</option>
                    <option value="Medium">🚗 Standard (Medium Budget)</option>
                    <option value="Luxury">✈️ Premium (Luxury Experience)</option>
                  </select>
                </div>

                <div className="md:col-span-2 flex items-end">
                  <button
                      type="submit" disabled={loading}
                      className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold py-3.5 px-4 rounded-xl shadow-lg shadow-indigo-600/20 transition-all duration-300 disabled:opacity-50 active:scale-[0.98]"
                  >
                    {loading ? (
                        <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Consulting Gemini...
                    </span>
                    ) : 'Generate Travel Plan ✨'}
                  </button>
                </div>

              </div>
            </form>
          </div>

          {/* Results */}
          {itinerary && (
              <div className="space-y-10">
                <div className="border-b border-slate-800/80 pb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h2 className="text-3xl font-bold text-white capitalize tracking-tight">{itinerary.destination} Itinerary</h2>
                    <p className="text-slate-400 font-light mt-1">AI-generated masterplan for your upcoming adventure</p>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    <span className="px-3 py-1 rounded-md bg-slate-900 border border-slate-800 text-xs text-indigo-400 font-medium">{itinerary.days} Days</span>
                    <span className="px-3 py-1 rounded-md bg-slate-900 border border-slate-800 text-xs text-violet-400 font-medium">{itinerary.budget} Budget</span>
                    <span className="px-3 py-1 rounded-md bg-slate-900 border border-slate-800 text-xs text-emerald-400 font-medium">{itinerary.members} Travelers</span>
                  </div>
                </div>

                <div className="relative border-l border-slate-800 ml-4 md:ml-6 space-y-12">
                  {itinerary.planData.map((dayPlan, index) => (
                      <div key={index} className="relative pl-8 md:pl-10 group">
                        <div className="absolute left-[-9px] top-1.5 w-4 h-4 rounded-full bg-slate-950 border-2 border-indigo-500 group-hover:bg-indigo-400 transition-colors shadow-sm shadow-indigo-500/50"></div>
                        <div className="bg-slate-900/30 border border-slate-800/60 rounded-xl p-6 shadow-lg hover:border-slate-700/60 transition-all duration-300 backdrop-blur-sm">
                          <div className="flex items-center gap-3 mb-4">
                      <span className="text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                        Day {dayPlan.day}
                      </span>
                            <h3 className="text-lg md:text-xl font-bold text-slate-100">{dayPlan.title}</h3>
                          </div>
                          <ul className="space-y-3.5">
                            {dayPlan.activities.map((activity, i) => (
                                <li key={i} className="flex items-start text-sm md:text-base text-slate-400 font-light leading-relaxed">
                                  <span className="text-indigo-500 mr-3 mt-1 text-xs">◆</span>
                                  <span>{activity}</span>
                                </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                  ))}
                </div>
              </div>
          )}
        </div>
      </div>
  );
};

export default Generator;