import { useState } from 'react';
import { Heart, Coffee, CreditCard, Users, Target, Award, ArrowLeft } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Support = () => {
  const [selectedAmount, setSelectedAmount] = useState(10);
  const [customAmount, setCustomAmount] = useState('');
  const [donationType, setDonationType] = useState<'one-time' | 'monthly'>('one-time');
  const [showThankYou, setShowThankYou] = useState(false);

  const predefinedAmounts = [5, 10, 25, 50, 100];

  const handleDonate = () => {
    // Simulate donation process
    setShowThankYou(true);
    setTimeout(() => setShowThankYou(false), 5000);
  };

  const impactItems = [
    {
      icon: <Users className="h-8 w-8 text-green-600" />,
      title: "Community Building",
      description: "Help us organize diaspora events and build stronger connections across Europe.",
      amount: "€25"
    },
    {
      icon: <Target className="h-8 w-8 text-blue-600" />,
      title: "Investigative Reporting",
      description: "Support in-depth coverage of migration policies and their real-world impact.",
      amount: "€50"
    },
    {
      icon: <Award className="h-8 w-8 text-yellow-600" />,
      title: "Platform Development",
      description: "Improve our website and develop new features for better user experience.",
      amount: "€100"
    }
  ];

  const supporters = [
    { name: "Amara K.", location: "Berlin", amount: "€50", message: "Essential news for our community!" },
    { name: "Kwame A.", location: "Paris", amount: "€25", message: "Keep up the great work!" },
    { name: "Fatima M.", location: "Amsterdam", amount: "€100", message: "Proud to support African voices in Europe." },
    { name: "David O.", location: "London", amount: "€30", message: "Thank you for the migration updates!" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-yellow-500 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-white/20 p-4 rounded-full">
              <Heart className="h-12 w-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Support AfriEuropa News
          </h1>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
            Help us continue bringing you quality diaspora news, migration updates, and community stories. 
            Your support keeps our journalism independent and accessible to everyone.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
              <div className="text-2xl font-bold text-white">50,000+</div>
              <div className="text-white/80 text-base">Monthly Readers</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
              <div className="text-2xl font-bold text-white">200+</div>
              <div className="text-white/80 text-base">Articles Published</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4">
              <div className="text-2xl font-bold text-white">15</div>
              <div className="text-white/80 text-base">Countries Covered</div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Donation Form */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Make a Donation</h2>
            
            {showThankYou ? (
              <div className="text-center py-8">
                <div className="text-6xl mb-4">🎉</div>
                <h3 className="text-2xl font-bold text-green-600 mb-4">Thank You!</h3>
                <p className="text-lg text-gray-600">
                  Your support means the world to us. Together, we're building a stronger diaspora community.
                </p>
              </div>
            ) : (
              <>
                {/* Donation Type */}
                <div className="mb-6">
                  <div className="flex rounded-lg border border-gray-300 overflow-hidden">
                    <button
                      onClick={() => setDonationType('one-time')}
                      className={`flex-1 py-3 px-4 text-base font-medium ${
                        donationType === 'one-time'
                          ? 'bg-green-600 text-white'
                          : 'bg-white text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      One-time
                    </button>
                    <button
                      onClick={() => setDonationType('monthly')}
                      className={`flex-1 py-3 px-4 text-base font-medium ${
                        donationType === 'monthly'
                          ? 'bg-green-600 text-white'
                          : 'bg-white text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      Monthly
                    </button>
                  </div>
                </div>

                {/* Amount Selection */}
                <div className="mb-6">
                  <label className="block text-lg font-medium text-gray-700 mb-4">
                    Choose Amount (EUR)
                  </label>
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    {predefinedAmounts.map((amount) => (
                      <button
                        key={amount}
                        onClick={() => {
                          setSelectedAmount(amount);
                          setCustomAmount('');
                        }}
                        className={`py-3 px-4 rounded-lg border text-lg font-medium ${
                          selectedAmount === amount && !customAmount
                            ? 'border-green-600 bg-green-50 text-green-600'
                            : 'border-gray-300 text-gray-700 hover:border-green-300'
                        }`}
                      >
                        €{amount}
                      </button>
                    ))}
                  </div>
                  <div>
                    <input
                      type="number"
                      placeholder="Custom amount"
                      value={customAmount}
                      onChange={(e) => {
                        setCustomAmount(e.target.value);
                        setSelectedAmount(0);
                      }}
                      className="w-full py-3 px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 text-lg"
                    />
                  </div>
                </div>

                {/* Donation Methods */}
                <div className="space-y-4 mb-6">
                  <button
                    onClick={handleDonate}
                    className="w-full flex items-center justify-center py-4 px-6 bg-gradient-to-r from-green-600 to-yellow-500 text-white rounded-lg hover:from-green-700 hover:to-yellow-600 transition-all duration-200 text-lg font-medium"
                  >
                    <CreditCard className="h-6 w-6 mr-3" />
                    Donate €{customAmount || selectedAmount} {donationType === 'monthly' ? '/month' : ''}
                  </button>
                  
                  <div className="flex space-x-4">
                    <a
                      href="#"
                      className="flex-1 flex items-center justify-center py-3 px-4 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors text-base font-medium"
                    >
                      <Coffee className="h-5 w-5 mr-2" />
                      Buy Me a Coffee
                    </a>
                    <a
                      href="#"
                      className="flex-1 flex items-center justify-center py-3 px-4 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors text-base font-medium"
                    >
                      <Heart className="h-5 w-5 mr-2" />
                      Patreon
                    </a>
                  </div>
                </div>

                <p className="text-sm text-gray-600 text-center">
                  Your donation is secure and helps us maintain editorial independence.
                </p>
              </>
            )}
          </div>

          {/* Impact & Information */}
          <div className="space-y-8">
            {/* Your Impact */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Your Impact</h3>
              <div className="space-y-6">
                {impactItems.map((item, index) => (
                  <div key={index} className="flex items-start">
                    <div className="flex-shrink-0 mr-4">
                      {item.icon}
                    </div>
                    <div>
                      <div className="flex items-center mb-2">
                        <h4 className="text-lg font-semibold text-gray-900 mr-2">{item.title}</h4>
                        <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm font-medium">
                          {item.amount}
                        </span>
                      </div>
                      <p className="text-gray-600 text-base">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Supporters */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Recent Supporters</h3>
              <div className="space-y-4">
                {supporters.map((supporter, index) => (
                  <div key={index} className="border-l-4 border-green-500 pl-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="font-semibold text-gray-900 text-base">
                        {supporter.name} • {supporter.location}
                      </div>
                      <div className="text-green-600 font-medium text-base">{supporter.amount}</div>
                    </div>
                    <p className="text-gray-600 text-base italic">"{supporter.message}"</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Why Support Us */}
            <div className="bg-green-50 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Why Support Us?</h3>
              <ul className="space-y-3 text-base text-gray-700">
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  Independent journalism focused on the African diaspora
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  Up-to-date migration and policy information
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  Community building and networking opportunities
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  Free access for everyone, regardless of financial situation
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-12">
          <a
            href="/"
            className="inline-flex items-center text-green-600 hover:text-green-700 font-medium text-lg"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to AfriEuropa News
          </a>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Support;