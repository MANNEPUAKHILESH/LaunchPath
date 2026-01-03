import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { useData } from '../../contexts/DataContext';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';



const DashboardOverview: React.FC = () => {
  const { analysisResult, recommendations } = useData();

  if (!analysisResult) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 text-center">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
          No Analysis Data Available
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Complete an analysis first to see your startup performance metrics and recommendations.
        </p>
        <Link
          to="/analysis"
          className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors"
        >
          Start Analysis
          <ChevronRight size={16} className="ml-1" />
        </Link>
      </div>
    );
  }

  const {
    overallScore,
    financeScore,
    marketingScore,
    salesScore,
    competitionScore
  } = analysisResult;

  const domainScores = [
    { name: 'Finance', score: financeScore.score },
    { name: 'Marketing', score: marketingScore.score },
    { name: 'Sales', score: salesScore.score },
    { name: 'Competition', score: competitionScore.score },
  ];

  const highPriorityRecs = recommendations.filter(rec => rec.priority === 'high');

  return (
    <div className="space-y-6">
      {/* Overall Score Card */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="col-span-1">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Overall Performance
            </h2>
            <div className="flex items-center justify-center h-48">
              <div className="relative">
                <div className="absolute inset-0 flex items-center justify-center flex-col">
                  <span className="text-4xl font-bold text-gray-900 dark:text-white">{overallScore}</span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">out of 100</span>
                </div>
                <ResponsiveContainer width={200} height={200}>
                  <PieChart>
                    <Pie
                      data={[{ value: overallScore }, { value: 100 - overallScore }]}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      startAngle={90}
                      endAngle={-270}
                      dataKey="value"
                    >
                      <Cell
                        fill={
                          overallScore >= 80 ? '#4ADE80' :
                            overallScore >= 60 ? '#FACC15' :
                              overallScore >= 40 ? '#FB923C' :
                                '#EF4444'
                        }
                      />
                      <Cell fill="#E5E7EB" />
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
          <div className="col-span-2">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Domain Performance
            </h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart
                data={domainScores}
                margin={{
                  top: 5,
                  right: 30,
                  left: 20,
                  bottom: 5,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Bar dataKey="score" fill="#3B82F6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Summary Card */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
          Analysis Summary
        </h2>
        <p className="text-gray-700 dark:text-gray-300">
          {analysisResult.summary}
        </p>
      </div>

      {/* High Priority Recommendations */}
      {highPriorityRecs.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Critical Action Items
          </h2>
          <div className="space-y-4">
            {highPriorityRecs.map((rec) => (
              <div
                key={rec.id}
                className="border-l-4 border-red-500 pl-4 py-2"
              >
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  {rec.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                  {rec.description}
                </p>
                <ul className="list-disc list-inside text-sm text-gray-700 dark:text-gray-300">
                  {rec.actionItems.slice(0, 2).map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
                {rec.actionItems.length > 2 && (
                  <Link
                    to={`/recommendations/${rec.id}`}
                    className="text-sm text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center mt-2"
                  >
                    See all action items
                    <ChevronRight size={14} className="ml-1" />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link
          to="/analysis"
          className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-all"
        >
          <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
            Update Analysis
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Review and update your startup data for a fresh analysis.
          </p>
        </Link>
        <Link
          to="/recommendations"
          className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-all"
        >
          <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
            All Recommendations
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            View the complete list of personalized recommendations.
          </p>
        </Link>
        <Link
          to="/export"
          className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-all"
        >
          <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
            Export Results
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Download or share your analysis results as PDF or HTML.
          </p>
        </Link>
      </div>
    </div>
  );
};

export default DashboardOverview;