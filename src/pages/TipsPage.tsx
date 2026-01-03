import React, { useState } from 'react';
import { 
  Lightbulb, 
  TrendingUp, 
  Search, 
  Filter, 
  ChevronDown 
} from 'lucide-react';

const TipsPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeFilter, setActiveFilter] = useState<string>('');
  const [showFilters, setShowFilters] = useState<boolean>(false);

  const tipCategories = [
    { id: 'all', name: 'All Tips' },
    { id: 'idea', name: 'Idea Stage' },
    { id: 'early', name: 'Early Stage' },
    { id: 'growth', name: 'Growth Stage' }
  ];

  const tipFilters = [
    { id: 'finance', name: 'Finance' },
    { id: 'marketing', name: 'Marketing' },
    { id: 'sales', name: 'Sales' },
    { id: 'competition', name: 'Competition' },
    { id: 'trending', name: 'Trending' },
    { id: 'new', name: 'Newest' }
  ];

  // Mock data for tips
  const tips = [
    {
      id: 1,
      title: 'Building a Sustainable Burn Rate',
      description: 'Learn how to manage your startup expenses and extend runway without compromising growth.',
      category: 'early',
      domain: 'finance',
      isTrending: true,
      date: '2023-04-15'
    },
    {
      id: 2,
      title: 'Content Marketing Strategies for Early-Stage Startups',
      description: 'Practical approaches to content marketing that work with limited resources and time.',
      category: 'early',
      domain: 'marketing',
      isTrending: true,
      date: '2023-05-22'
    },
    {
      id: 3,
      title: 'Customer Discovery Techniques',
      description: 'Effective methods to validate your business idea with real customer feedback.',
      category: 'idea',
      domain: 'sales',
      isTrending: false,
      date: '2023-06-10'
    },
    {
      id: 4,
      title: 'Competitive Analysis Framework',
      description: 'A step-by-step guide to understanding your competitive landscape and finding your edge.',
      category: 'early',
      domain: 'competition',
      isTrending: false,
      date: '2023-03-18'
    },
    {
      id: 5,
      title: 'Building Your First Sales Funnel',
      description: 'Design a sales process that converts leads into customers efficiently.',
      category: 'early',
      domain: 'sales',
      isTrending: false,
      date: '2023-07-05'
    },
    {
      id: 6,
      title: 'Funding Options for Indian Startups',
      description: 'Explore various funding sources available to startups in the Indian ecosystem.',
      category: 'idea',
      domain: 'finance',
      isTrending: true,
      date: '2023-08-20'
    },
    {
      id: 7,
      title: 'Scaling Customer Acquisition Channels',
      description: 'Strategies to scale your marketing efforts as you move from early adopters to mainstream customers.',
      category: 'growth',
      domain: 'marketing',
      isTrending: false,
      date: '2023-09-12'
    },
    {
      id: 8,
      title: 'Building a Growth Team',
      description: 'How to structure and hire for a growth team that drives sustainable expansion.',
      category: 'growth',
      domain: 'sales',
      isTrending: false,
      date: '2023-10-05'
    },
    {
      id: 9,
      title: 'From MVP to Product-Market Fit',
      description: 'Key milestones and metrics to track as you evolve from minimum viable product to product-market fit.',
      category: 'early',
      domain: 'sales',
      isTrending: true,
      date: '2023-11-18'
    },
    {
      id: 10,
      title: 'Creating Barriers to Entry',
      description: 'Strategies to protect your business from competitors and create sustainable advantages.',
      category: 'growth',
      domain: 'competition',
      isTrending: false,
      date: '2023-12-01'
    }
  ];

  // Filter tips based on active category, filter, and search query
  const filteredTips = tips.filter(tip => {
    const matchesCategory = activeCategory === 'all' || tip.category === activeCategory;
    const matchesFilter = !activeFilter || 
                         (activeFilter === 'trending' && tip.isTrending) ||
                         (activeFilter === 'new' && new Date(tip.date) > new Date('2023-10-01')) ||
                         tip.domain === activeFilter;
    const matchesSearch = !searchQuery || 
                         tip.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tip.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesCategory && matchesFilter && matchesSearch;
  });

  // Format date for display
  const formatDate = (dateString: string): string => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <div className="pt-24 pb-16">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Tips & Market Trends
        </h1>
        <p className="text-gray-600 dark:text-gray-300 mt-2">
          Explore curated insights and strategies for startup success at every stage.
        </p>
      </div>

      {/* Search and Filter */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md leading-5 bg-white dark:bg-gray-800 placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="Search tips and trends..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="relative inline-block text-left">
            <div>
              <button 
                type="button" 
                className="inline-flex justify-center w-full rounded-md border border-gray-300 dark:border-gray-600 shadow-sm px-4 py-2 bg-white dark:bg-gray-800 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-1 focus:ring-offset-1 focus:ring-blue-500"
                onClick={() => setShowFilters(!showFilters)}
              >
                <Filter className="mr-2 h-5 w-5 text-gray-400" aria-hidden="true" />
                {activeFilter ? tipFilters.find(f => f.id === activeFilter)?.name : 'Filters'}
                <ChevronDown className="ml-2 -mr-1 h-5 w-5 text-gray-400" aria-hidden="true" />
              </button>
            </div>

            {showFilters && (
              <div 
                className="origin-top-right absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-white dark:bg-gray-800 ring-1 ring-black ring-opacity-5 z-10"
              >
                <div className="py-1" role="menu" aria-orientation="vertical">
                  {tipFilters.map((filter) => (
                    <button
                      key={filter.id}
                      className={`${
                        activeFilter === filter.id
                          ? 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white'
                          : 'text-gray-700 dark:text-gray-300'
                      } block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700`}
                      onClick={() => {
                        setActiveFilter(activeFilter === filter.id ? '' : filter.id);
                        setShowFilters(false);
                      }}
                    >
                      {filter.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="mb-8 border-b border-gray-200 dark:border-gray-700">
        <nav className="flex space-x-8" aria-label="Tabs">
          {tipCategories.map((category) => (
            <button
              key={category.id}
              className={`${
                activeCategory === category.id
                  ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300 dark:hover:border-gray-600'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Tips Grid */}
      {filteredTips.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTips.map((tip) => (
            <div 
              key={tip.id}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg"
            >
              <div className={`h-2 ${
                tip.domain === 'finance' ? 'bg-blue-500' :
                tip.domain === 'marketing' ? 'bg-green-500' :
                tip.domain === 'sales' ? 'bg-yellow-500' :
                'bg-purple-500'
              }`}></div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    tip.category === 'idea' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' :
                    tip.category === 'early' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                    'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400'
                  }`}>
                    {tip.category === 'idea' ? 'Idea Stage' :
                     tip.category === 'early' ? 'Early Stage' :
                     'Growth Stage'}
                  </span>
                  {tip.isTrending && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400">
                      <TrendingUp size={12} className="mr-1" />
                      Trending
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {tip.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {tip.description}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {formatDate(tip.date)}
                  </span>
                  <button className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300">
                    Read more
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg shadow-md">
          <Lightbulb size={48} className="mx-auto text-gray-400 dark:text-gray-500" />
          <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-white">
            No tips found
          </h3>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Try adjusting your search or filters to find what you're looking for.
          </p>
          <button
            onClick={() => {
              setActiveCategory('all');
              setActiveFilter('');
              setSearchQuery('');
            }}
            className="mt-4 px-4 py-2 text-sm font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 rounded-md hover:bg-blue-100 dark:hover:bg-blue-900/30"
          >
            Clear all filters
          </button>
        </div>
      )}

      {/* Market Trends Section */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          Latest Market Trends
        </h2>
        
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
          <div className="p-6">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Indian Startup Ecosystem Trends (2023)
            </h3>
            
            <div className="space-y-6">
              <div>
                <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                  Funding Landscape
                </h4>
                <p className="text-gray-600 dark:text-gray-300">
                  Despite global economic headwinds, Indian startups secured $10 billion in funding during the first half of 2023, with fintech, SaaS, and health-tech emerging as the top sectors. Early-stage funding remains robust while growth-stage deals have seen more scrutiny and emphasis on profitability.
                </p>
              </div>
              
              <div>
                <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                  Emerging Sectors
                </h4>
                <p className="text-gray-600 dark:text-gray-300">
                  Climate tech, agri-tech, and deep tech are experiencing rapid growth with increased investor interest. B2B startups focusing on enterprise solutions for traditional industries are seeing stronger unit economics and faster paths to profitability than consumer-facing startups.
                </p>
              </div>
              
              <div>
                <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                  Government Initiatives
                </h4>
                <p className="text-gray-600 dark:text-gray-300">
                  New policies supporting domestic manufacturing, AI research, and semiconductor design are creating opportunities for startups in these domains. Tax benefits and simplified compliance for startups continue to improve the ease of doing business in India.
                </p>
              </div>
              
              <div>
                <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                  Talent Trends
                </h4>
                <p className="text-gray-600 dark:text-gray-300">
                  The startup talent landscape is evolving with increased availability of experienced professionals from established startups. Remote work has enabled startups to access talent from tier 2 and tier 3 cities, reducing operational costs while maintaining quality.
                </p>
              </div>
            </div>
            
            <div className="mt-6 text-right">
              <button className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium">
                Read full report
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TipsPage;