  import { Heart, Coffee } from 'lucide-react';

const Footer = () => {
  const footerLinks = [
    'About Us',
    'Contact',
    'Advertise',
    'Privacy Policy',
    'Editorial Policy'
  ];

  const socialLinks = [
    { name: 'LinkedIn', icon: '💼', url: '#' },
    { name: 'Twitter/X', icon: '🐦', url: '#' },
    { name: 'Instagram', icon: '📸', url: '#' },
    { name: 'YouTube', icon: '📺', url: '#' }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="md:col-span-1">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-green-600 to-yellow-500 rounded-full mr-3"></div>
              <h3 className="text-2xl font-bold">AfriEuropa News</h3>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed text-base">
              Connecting the African diaspora across Europe with news, opportunities, 
              and stories that matter. Your bridge between Africa and Europe.
            </p>
            
            {/* Social Media */}
            <div className="flex space-x-4 mb-6">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors duration-200"
                  title={social.name}
                >
                  <span className="text-lg">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Links Section */}
          <div className="md:col-span-1">
            <h4 className="text-xl font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors duration-200 text-base"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Section */}
          <div className="md:col-span-1">
            <h4 className="text-xl font-semibold mb-4">Support Our Work</h4>
            <p className="text-gray-400 mb-4 text-base">
              Help us continue bringing you quality diaspora news and stories.
            </p>
            
            <div className="space-y-3">
              <a
                href="#"
                className="inline-flex items-center bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-lg transition-colors duration-200"
              >
                <Coffee className="h-4 w-4 mr-2" />
                Buy Me a Coffee
              </a>
              
              <a
                href="#"
                className="inline-flex items-center bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg transition-colors duration-200 ml-3"
              >
                <Heart className="h-4 w-4 mr-2" />
                Support on Patreon
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2025 AfriEuropa News. All rights reserved.
          </p>
          <p className="text-gray-400 text-sm mt-2 md:mt-0">
            Made with ❤️ for the African diaspora in Europe
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;