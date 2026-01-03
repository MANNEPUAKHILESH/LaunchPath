import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend
} from 'recharts';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { ChevronRight, Download, Share } from 'lucide-react';
import RecommendationCard from './RecommendationCard';



const AnalysisResults: React.FC = () => {
  const { analysisResult, recommendations, saveCurrentAnalysis } = useData();
  const [analysisName, setAnalysisName] = useState('');
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [showShareDialog, setShowShareDialog] = useState(false);

  if (!analysisResult) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 dark:text-gray-300">
          No analysis data available. Please complete the analysis form first.
        </p>
      </div>
    );
  }

  const {
    overallScore,
    financeScore,
    marketingScore,
    salesScore,
    competitionScore,
    summary
  } = analysisResult;

  const radarData = [
    { subject: 'Finance', A: financeScore.score, fullMark: 100 },
    { subject: 'Marketing', A: marketingScore.score, fullMark: 100 },
    { subject: 'Sales', A: salesScore.score, fullMark: 100 },
    { subject: 'Competition', A: competitionScore.score, fullMark: 100 },
  ];

  const handleSave = () => {
    if (analysisName.trim()) {
      // Save locally via context
      saveCurrentAnalysis(analysisName);

      // Also download as JSON
      const dataStr = JSON.stringify({ analysisResult, recommendations }, null, 2);
      const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);

      const exportFileDefaultName = `analysis-${analysisName.replace(/\s+/g, '-').toLowerCase()}-${new Date().toISOString().split('T')[0]}.json`;

      const linkElement = document.createElement('a');
      linkElement.setAttribute('href', dataUri);
      linkElement.setAttribute('download', exportFileDefaultName);
      linkElement.click();

      setShowSaveDialog(false);
      setAnalysisName('');
    }
  };

  const handleExportPDF = async () => {
    const element = document.getElementById('analysis-dashboard');
    if (!element) return;

    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        logging: false,
        useCORS: true,
        backgroundColor: '#ffffff'
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } as any);

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;

      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
      const imgX = (pdfWidth - imgWidth * ratio) / 2;
      const imgY = 30; // Top margin

      pdf.setFontSize(20);
      pdf.text('Startup Analysis Report', pdfWidth / 2, 20, { align: 'center' });
      pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight * ratio);
      pdf.save('startup-analysis-report.pdf');
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to generate PDF. Please try again.');
    }
  };

  const handleShare = (platform: 'email' | 'whatsapp') => {
    const text = `Check out my startup analysis report! Overall Score: ${overallScore}/100. ${summary}`;
    const url = window.location.href;

    if (platform === 'email') {
      window.open(`mailto:?subject=Startup Analysis Report&body=${encodeURIComponent(text + '\n\n' + url)}`);
    } else if (platform === 'whatsapp') {
      window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`);
    }
    setShowShareDialog(false);
  };

  return (
    <div className="space-y-8" id="analysis-dashboard">
      {/* Overall Score */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="flex flex-col items-center justify-center">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Overall Score
            </h2>
            <div className="relative">
              <div className="absolute inset-0 flex items-center justify-center flex-col">
                <span className="text-5xl font-bold text-gray-900 dark:text-white">{overallScore}</span>
                <span className="text-sm text-gray-500 dark:text-gray-400">out of 100</span>
              </div>
              <ResponsiveContainer width={200} height={200}>
                <PieChart>
                  <Pie
                    data={[{ value: overallScore }, { value: 100 - overallScore }]}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={90}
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

          <div className="lg:col-span-2">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Domain Performance
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart outerRadius={90} data={radarData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" />
                <PolarRadiusAxis domain={[0, 100]} />
                <Radar name="Performance" dataKey="A" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.6} />
                <Legend />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Summary Card */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
          Analysis Summary
        </h2>
        <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
          {summary}
        </p>
      </div>

      {/* Domain Breakdown Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Finance */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
          <div className="bg-blue-600 text-white p-4">
            <h3 className="text-xl font-semibold">Finance</h3>
            <div className="flex items-center mt-1">
              <div className="w-full bg-white/30 rounded-full h-2.5">
                <div
                  className="bg-white h-2.5 rounded-full"
                  style={{ width: `${financeScore.score}%` }}
                ></div>
              </div>
              <span className="ml-2 font-bold">{financeScore.score}%</span>
            </div>
          </div>
          <div className="p-4">
            {financeScore.strengths.length > 0 && (
              <div className="mb-4">
                <h4 className="font-semibold text-green-600 dark:text-green-400 mb-2">Strengths</h4>
                <ul className="list-disc list-inside text-gray-700 dark:text-gray-300">
                  {financeScore.strengths.map((strength, i) => (
                    <li key={i}>{strength}</li>
                  ))}
                </ul>
              </div>
            )}

            {financeScore.weaknesses.length > 0 && (
              <div className="mb-4">
                <h4 className="font-semibold text-yellow-600 dark:text-yellow-400 mb-2">Areas for Improvement</h4>
                <ul className="list-disc list-inside text-gray-700 dark:text-gray-300">
                  {financeScore.weaknesses.map((weakness, i) => (
                    <li key={i}>{weakness}</li>
                  ))}
                </ul>
              </div>
            )}

            {financeScore.redFlags.length > 0 && (
              <div>
                <h4 className="font-semibold text-red-600 dark:text-red-400 mb-2">Critical Issues</h4>
                <ul className="list-disc list-inside text-gray-700 dark:text-gray-300">
                  {financeScore.redFlags.map((flag, i) => (
                    <li key={i}>{flag}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Marketing */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
          <div className="bg-green-600 text-white p-4">
            <h3 className="text-xl font-semibold">Marketing</h3>
            <div className="flex items-center mt-1">
              <div className="w-full bg-white/30 rounded-full h-2.5">
                <div
                  className="bg-white h-2.5 rounded-full"
                  style={{ width: `${marketingScore.score}%` }}
                ></div>
              </div>
              <span className="ml-2 font-bold">{marketingScore.score}%</span>
            </div>
          </div>
          <div className="p-4">
            {marketingScore.strengths.length > 0 && (
              <div className="mb-4">
                <h4 className="font-semibold text-green-600 dark:text-green-400 mb-2">Strengths</h4>
                <ul className="list-disc list-inside text-gray-700 dark:text-gray-300">
                  {marketingScore.strengths.map((strength, i) => (
                    <li key={i}>{strength}</li>
                  ))}
                </ul>
              </div>
            )}

            {marketingScore.weaknesses.length > 0 && (
              <div className="mb-4">
                <h4 className="font-semibold text-yellow-600 dark:text-yellow-400 mb-2">Areas for Improvement</h4>
                <ul className="list-disc list-inside text-gray-700 dark:text-gray-300">
                  {marketingScore.weaknesses.map((weakness, i) => (
                    <li key={i}>{weakness}</li>
                  ))}
                </ul>
              </div>
            )}

            {marketingScore.redFlags.length > 0 && (
              <div>
                <h4 className="font-semibold text-red-600 dark:text-red-400 mb-2">Critical Issues</h4>
                <ul className="list-disc list-inside text-gray-700 dark:text-gray-300">
                  {marketingScore.redFlags.map((flag, i) => (
                    <li key={i}>{flag}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Sales */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
          <div className="bg-yellow-600 text-white p-4">
            <h3 className="text-xl font-semibold">Sales</h3>
            <div className="flex items-center mt-1">
              <div className="w-full bg-white/30 rounded-full h-2.5">
                <div
                  className="bg-white h-2.5 rounded-full"
                  style={{ width: `${salesScore.score}%` }}
                ></div>
              </div>
              <span className="ml-2 font-bold">{salesScore.score}%</span>
            </div>
          </div>
          <div className="p-4">
            {salesScore.strengths.length > 0 && (
              <div className="mb-4">
                <h4 className="font-semibold text-green-600 dark:text-green-400 mb-2">Strengths</h4>
                <ul className="list-disc list-inside text-gray-700 dark:text-gray-300">
                  {salesScore.strengths.map((strength, i) => (
                    <li key={i}>{strength}</li>
                  ))}
                </ul>
              </div>
            )}

            {salesScore.weaknesses.length > 0 && (
              <div className="mb-4">
                <h4 className="font-semibold text-yellow-600 dark:text-yellow-400 mb-2">Areas for Improvement</h4>
                <ul className="list-disc list-inside text-gray-700 dark:text-gray-300">
                  {salesScore.weaknesses.map((weakness, i) => (
                    <li key={i}>{weakness}</li>
                  ))}
                </ul>
              </div>
            )}

            {salesScore.redFlags.length > 0 && (
              <div>
                <h4 className="font-semibold text-red-600 dark:text-red-400 mb-2">Critical Issues</h4>
                <ul className="list-disc list-inside text-gray-700 dark:text-gray-300">
                  {salesScore.redFlags.map((flag, i) => (
                    <li key={i}>{flag}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Competition */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
          <div className="bg-purple-600 text-white p-4">
            <h3 className="text-xl font-semibold">Competition</h3>
            <div className="flex items-center mt-1">
              <div className="w-full bg-white/30 rounded-full h-2.5">
                <div
                  className="bg-white h-2.5 rounded-full"
                  style={{ width: `${competitionScore.score}%` }}
                ></div>
              </div>
              <span className="ml-2 font-bold">{competitionScore.score}%</span>
            </div>
          </div>
          <div className="p-4">
            {competitionScore.strengths.length > 0 && (
              <div className="mb-4">
                <h4 className="font-semibold text-green-600 dark:text-green-400 mb-2">Strengths</h4>
                <ul className="list-disc list-inside text-gray-700 dark:text-gray-300">
                  {competitionScore.strengths.map((strength, i) => (
                    <li key={i}>{strength}</li>
                  ))}
                </ul>
              </div>
            )}

            {competitionScore.weaknesses.length > 0 && (
              <div className="mb-4">
                <h4 className="font-semibold text-yellow-600 dark:text-yellow-400 mb-2">Areas for Improvement</h4>
                <ul className="list-disc list-inside text-gray-700 dark:text-gray-300">
                  {competitionScore.weaknesses.map((weakness, i) => (
                    <li key={i}>{weakness}</li>
                  ))}
                </ul>
              </div>
            )}

            {competitionScore.redFlags.length > 0 && (
              <div>
                <h4 className="font-semibold text-red-600 dark:text-red-400 mb-2">Critical Issues</h4>
                <ul className="list-disc list-inside text-gray-700 dark:text-gray-300">
                  {competitionScore.redFlags.map((flag, i) => (
                    <li key={i}>{flag}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Top Recommendations */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
          Top Recommendations
        </h2>
        <div className="space-y-4">
          {recommendations.slice(0, 3).map((rec) => (
            <RecommendationCard key={rec.id} recommendation={rec} />
          ))}
        </div>
        <div className="mt-6 text-center">
          <button className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors">
            View All Recommendations
            <ChevronRight size={16} className="ml-1" />
          </button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col md:flex-row justify-center space-y-4 md:space-y-0 md:space-x-4 pt-4">
        <button
          onClick={() => setShowSaveDialog(true)}
          className="flex items-center justify-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors"
        >
          <Download size={18} className="mr-2" />
          Save Analysis
        </button>
        <button
          onClick={handleExportPDF}
          className="flex items-center justify-center px-6 py-3 bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 border border-blue-600 dark:border-blue-400 rounded-md hover:bg-blue-50 dark:hover:bg-gray-700 transition-colors"
        >
          <Download size={18} className="mr-2" />
          Export as PDF
        </button>
        <button
          onClick={() => setShowShareDialog(true)}
          className="flex items-center justify-center px-6 py-3 bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 border border-blue-600 dark:border-blue-400 rounded-md hover:bg-blue-50 dark:hover:bg-gray-700 transition-colors"
        >
          <Share size={18} className="mr-2" />
          Share Report
        </button>
      </div>

      {/* Save Dialog */}
      {showSaveDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-md">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Save Analysis
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Enter a name for this analysis. It will be saved to your profile and downloaded as a JSON file.
            </p>
            <input
              type="text"
              value={analysisName}
              onChange={(e) => setAnalysisName(e.target.value)}
              placeholder="Analysis name"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
            />
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowSaveDialog(false)}
                className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={!analysisName.trim()}
                className={`px-4 py-2 rounded-md transition-colors ${analysisName.trim()
                  ? 'bg-blue-600 hover:bg-blue-700 text-white'
                  : 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                  }`}
              >
                Save & Download
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Share Dialog */}
      {showShareDialog && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-md">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Share Report
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Choose a platform to share your analysis report.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => handleShare('email')}
                className="flex flex-col items-center justify-center p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-full mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="font-medium text-gray-900 dark:text-white">Email</span>
              </button>
              <button
                onClick={() => handleShare('whatsapp')}
                className="flex flex-col items-center justify-center p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                <div className="bg-green-100 dark:bg-green-900 p-3 rounded-full mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </div>
                <span className="font-medium text-gray-900 dark:text-white">WhatsApp</span>
              </button>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setShowShareDialog(false)}
                className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AnalysisResults;