import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Section from '../components/Section';
import Newsletter from '../components/Newsletter';
import Footer from '../components/Footer';

function Index() {
  // Sample data for different sections
  const latestNewsArticles = [
    {
      title: "EU Blue Card Requirements Updated for 2025: New Opportunities for African Professionals",
      excerpt: "The European Union announces significant changes to Blue Card eligibility, making it easier for skilled African workers to obtain residence permits.",
      image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600",
      readTime: "4 min read",
      timeAgo: "3 hours ago"
    },
    {
      title: "African Students Win Big at European Innovation Challenge",
      excerpt: "Three African diaspora students from universities across Europe take top prizes in the annual EU Innovation Challenge with groundbreaking solutions.",
      image: "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=600",
      readTime: "3 min read",
      timeAgo: "6 hours ago"
    },
    {
      title: "New Scholarship Program Targets African Women in STEM",
      excerpt: "The European Research Council launches a €50 million scholarship program specifically designed for African women pursuing STEM degrees in Europe.",
      image: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=600",
      readTime: "5 min read",
      timeAgo: "1 day ago"
    }
  ];

  const policyMigrationArticles = [
    {
      title: "Complete Guide to Germany's Chancenkarte: Application Process and Requirements",
      excerpt: "Everything you need to know about applying for Germany's new points-based immigration system, including required documents and scoring criteria.",
      image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600",
      readTime: "8 min read",
      timeAgo: "2 days ago"
    },
    {
      title: "France Simplifies Work Permit Process for African Entrepreneurs",
      excerpt: "New streamlined procedures make it easier for African business owners to establish companies and obtain work permits in France.",
      image: "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=600",
      readTime: "6 min read",
      timeAgo: "3 days ago"
    },
    {
      title: "Understanding Your Rights: Worker Protection Laws Across Europe",
      excerpt: "A comprehensive overview of labor rights and protections available to African workers in different European countries.",
      image: "https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=600",
      readTime: "7 min read",
      timeAgo: "4 days ago"
    }
  ];

  const cultureLifestyleArticles = [
    {
      title: "The Rise of African Fashion in European Runways",
      excerpt: "How African designers are making their mark in Paris, Milan, and London fashion weeks, bringing authentic African aesthetics to global audiences.",
      image: "https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=600",
      readTime: "5 min read",
      timeAgo: "1 day ago"
    },
    {
      title: "Recipe Corner: Bringing Home Flavors to European Kitchens",
      excerpt: "Discover how to recreate authentic African dishes using ingredients readily available in European supermarkets.",
      image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600",
      readTime: "4 min read",
      timeAgo: "2 days ago"
    },
    {
      title: "Raising African Children in Europe: Balancing Two Cultures",
      excerpt: "Parents share their experiences and strategies for helping their children maintain African cultural identity while integrating into European society.",
      image: "https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg?auto=compress&cs=tinysrgb&w=600",
      readTime: "6 min read",
      timeAgo: "3 days ago"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Hero />
      
      {/* Latest News Section */}
      <Section 
        title="Latest News" 
        articles={latestNewsArticles}
      />
      
      {/* Policy & Migration Section */}
      <div className="bg-gray-50">
        <Section 
          title="Policy & Migration" 
          articles={policyMigrationArticles}
        />
      </div>
      
      {/* Culture & Lifestyle Section */}
      <Section 
        title="Culture & Lifestyle" 
        articles={cultureLifestyleArticles}
      />
      
      {/* Newsletter Signup */}
      <Newsletter />
      
      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Index;