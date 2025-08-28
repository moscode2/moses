import { useState } from 'react';
import { Mail } from 'lucide-react';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      // Reset after 3 seconds
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  return (
    <section className="bg-gradient-to-r from-green-600 to-yellow-500 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex justify-center mb-4">
          <div className="bg-white/20 p-3 rounded-full">
            <Mail className="h-8 w-8 text-white" />
          </div>
        </div>
        
        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
          Join AfriEuropa Weekly
        </h2>
        
        <p className="text-white/90 text-xl mb-8 max-w-2xl mx-auto">
          Your diaspora news & opportunities digest. Get the latest updates on migration policies, 
          job opportunities, cultural events, and inspiring stories from the African diaspora in Europe.
        </p>

        {isSubscribed ? (
          <div className="bg-white/20 backdrop-blur-sm rounded-lg p-6 max-w-md mx-auto">
            <div className="text-white text-lg font-medium">
              🎉 Thank you for subscribing!
            </div>
            <p className="text-white/80 text-sm mt-2">
              Check your email for confirmation.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-white/50 focus:outline-none text-gray-900 placeholder-gray-500"
                required
              />
              <button
                type="submit"
                className="bg-white text-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white/50"
              >
                Subscribe
              </button>
            </div>
            <p className="text-white/70 text-xs mt-3">
              No spam, unsubscribe at any time. We respect your privacy.
            </p>
          </form>
        )}
      </div>
    </section>
  );
};

export default Newsletter;