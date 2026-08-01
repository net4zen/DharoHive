import React from 'react';

const Contact = () => {
  return (
    <div className="bg-museum-dark min-h-screen text-white pt-24 pb-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-museum-accent mb-2">Contact Us</h1>
        <p className="text-white/60 mb-8">Have a question or want to partner with DharoHive? Reach out to us.</p>
        
        <div className="glass-card p-8 rounded-3xl">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm text-white/60 mb-2">First Name</label>
                <input type="text" className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white outline-none focus:border-museum-accent transition" />
              </div>
              <div>
                <label className="block text-sm text-white/60 mb-2">Last Name</label>
                <input type="text" className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white outline-none focus:border-museum-accent transition" />
              </div>
            </div>
            
            <div>
              <label className="block text-sm text-white/60 mb-2">Email Address</label>
              <input type="email" className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white outline-none focus:border-museum-accent transition" />
            </div>
            
            <div>
              <label className="block text-sm text-white/60 mb-2">Message</label>
              <textarea rows="5" className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white outline-none focus:border-museum-accent transition"></textarea>
            </div>
            
            <button type="button" className="btn-primary w-full md:w-auto px-8">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
