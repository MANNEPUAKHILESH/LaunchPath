import React from 'react';
import { Link } from 'react-router-dom';
import { BarChart, TrendingUp, Award, ArrowRight } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const HomePage: React.FC = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="pt-24 pb-16">
      {/* Hero Section */}
      <section className="mb-24">
        <div className="text-center max-w-3xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Transform Your Startup With Data-Driven Insights
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Analyze your startup's performance across finance, marketing, sales, and competition. 
            Get personalized recommendations to accelerate your growth journey.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            {isAuthenticated ? (
              <Link 
                to="/analysis" 
                className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-md shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                Start Your Analysis
              </Link>
            ) : (
              <Link 
                to="/register" 
                className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-md shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                Get Started Free
              </Link>
            )}
            <Link 
              to="/tips" 
              className="px-8 py-3 bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 border border-blue-600 dark:border-blue-400 rounded-md shadow hover:shadow-md transition-all duration-300"
            >
              Explore Tips & Trends
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="mb-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Powerful Features for Growth
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Our platform provides everything you need to analyze your startup and make data-driven decisions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md transition-all duration-300 hover:shadow-lg">
              <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <BarChart className="text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                Comprehensive Analysis
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Input your startup data across finance, marketing, sales, and competition to get a 360° view of performance.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md transition-all duration-300 hover:shadow-lg">
              <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <TrendingUp className="text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                Smart Recommendations
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Get AI-powered recommendations tailored to your startup's unique situation and growth stage.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md transition-all duration-300 hover:shadow-lg">
              <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                <Award className="text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                Industry Insights
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Access curated tips and trends for early-stage startups in India to stay ahead of the competition.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="mb-24 bg-gray-50 dark:bg-gray-900 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              How It Works
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Our simple process helps you get actionable insights quickly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">1</div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Input Your Data</h3>
              <p className="text-gray-600 dark:text-gray-300">Complete our structured forms across key business domains.</p>
            </div>

            <div className="text-center">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">2</div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Get Analysis</h3>
              <p className="text-gray-600 dark:text-gray-300">Our engine normalizes and scores your data to identify strengths and weaknesses.</p>
            </div>

            <div className="text-center">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">3</div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Review Recommendations</h3>
              <p className="text-gray-600 dark:text-gray-300">Receive personalized tips and strategies for improvement.</p>
            </div>

            <div className="text-center">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">4</div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Take Action</h3>
              <p className="text-gray-600 dark:text-gray-300">Implement changes and track your progress over time.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="mb-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              What Founders Say
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Hear from startups that have accelerated their growth with our platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-full mr-4"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">Priya Sharma</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Founder, TechBridge</p>
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-300">
                "The analysis helped us identify critical gaps in our marketing strategy that we weren't aware of. Within three months of implementing the recommendations, our customer acquisition cost dropped by 40%."
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-full mr-4"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">Rajiv Mehta</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">CEO, FinEdge</p>
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-300">
                "As a fintech startup, we were struggling with scaling our sales operation. The platform provided clear, actionable insights that helped us restructure our approach and double our conversion rate."
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-full mr-4"></div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">Anjali Desai</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Founder, EcoMade</p>
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-300">
                "The competitive analysis was eye-opening. We discovered unique selling points we hadn't been emphasizing. After repositioning our brand based on the recommendations, our market share increased significantly."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-16 rounded-lg">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Startup?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join hundreds of founders who have accelerated their growth with data-driven insights.
          </p>
          <Link 
            to={isAuthenticated ? "/analysis" : "/register"} 
            className="inline-flex items-center px-8 py-3 bg-white text-blue-600 rounded-md shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
          >
            {isAuthenticated ? "Start Analysis" : "Get Started Free"}
            <ArrowRight className="ml-2" size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;