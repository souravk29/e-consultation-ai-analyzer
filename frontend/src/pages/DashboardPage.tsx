import { useState, useEffect } from 'react';
import { analyzeComments } from '@/api/analysisApi';
import { AnalysisResponse } from '@/lib/types';
import { MOCK_COMMENTS } from '@/api/mockData';
import { LoaderCircle, AlertTriangle } from 'lucide-react';

// Import Dashboard Components
import { ExecutiveSummaryCard } from '@/components/dashboard/ExecutiveSummaryCard';
import { SentimentPieChartCard } from '@/components/dashboard/SentimentPieChartCard';
import { TopicBrowserCard } from '@/components/dashboard/TopicBrowserCard';
import { WordCloudCard } from '@/components/dashboard/WordCloudCard';
import { CommentList } from '@/components/dashboard/CommentList';

export function DashboardPage() {
  const [analysis, setAnalysis] = useState<AnalysisResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<number | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const result = await analyzeComments(MOCK_COMMENTS);
        setAnalysis(result);
      } catch (err) {
        setError("Failed to analyze comments. Please ensure the backend server is running.");
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredComments = analysis?.analyzed_comments.filter(comment =>
    selectedTopic === null || comment.topics.includes(selectedTopic)
  );

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <LoaderCircle className="w-12 h-12 animate-spin text-blue-500" />
        <p className="ml-4 text-lg">Analyzing Comments...</p>
      </div>
    );
  }

  if (error || !analysis) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-red-50 text-red-700">
        <AlertTriangle className="w-16 h-16" />
        <h2 className="mt-4 text-2xl font-bold">An Error Occurred</h2>
        <p className="mt-2">{error}</p>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <h1 className="text-3xl font-bold tracking-tight mb-6">eConsultation Analysis Dashboard</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          <ExecutiveSummaryCard summary={analysis.executive_summary} />
          <CommentList
            comments={filteredComments || []}
            topics={analysis.topics}
            selectedTopic={selectedTopic}
          />
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <SentimentPieChartCard sentimentDistribution={analysis.overall_sentiment} />
          <TopicBrowserCard
            topics={analysis.topics}
            onTopicSelect={setSelectedTopic}
            selectedTopic={selectedTopic}
          />
          <WordCloudCard wordCloudData={analysis.word_cloud_data} />
        </div>
      </div>
    </div>
  );
}