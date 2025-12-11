import React from 'react';

const Booking = () => {
  return (
    <div className="pt-28 pb-12 px-4 min-h-screen flex items-center justify-center bg-neutral-900">
      <div className="w-full max-w-2xl bg-black border border-neutral-800 p-8 rounded-xl shadow-2xl">
        <h2 className="text-3xl font-bold text-ink-gold mb-6 text-center">Book Your Session</h2>
        
        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-400 mb-2">Full Name</label>
              <input type="text" className="w-full bg-neutral-800 border border-neutral-700 text-white rounded p-3 focus:border-ink-gold outline-none" placeholder="John Doe" />
            </div>
            <div>
              <label className="block text-gray-400 mb-2">Email</label>
              <input type="email" className="w-full bg-neutral-800 border border-neutral-700 text-white rounded p-3 focus:border-ink-gold outline-none" placeholder="john@example.com" />
            </div>
          </div>

          <div>
            <label className="block text-gray-400 mb-2">Tattoo Placement</label>
            <select className="w-full bg-neutral-800 border border-neutral-700 text-white rounded p-3 focus:border-ink-gold outline-none">
              <option>Arm / Sleeve</option>
              <option>Leg</option>
              <option>Back</option>
              <option>Chest</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-400 mb-2">Description of Idea</label>
            <textarea rows="4" className="w-full bg-neutral-800 border border-neutral-700 text-white rounded p-3 focus:border-ink-gold outline-none" placeholder="Describe style, size, and elements..."></textarea>
          </div>

          <button type="submit" className="w-full bg-ink-gold hover:bg-yellow-600 text-black font-bold py-4 rounded transition-colors uppercase tracking-widest">
            Send Request
          </button>
        </form>
      </div>
    </div>
  );
};

export default Booking;