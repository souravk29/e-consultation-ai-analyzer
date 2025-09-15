// These types should mirror the Pydantic models in backend/app/models/analysis_models.py

export interface Comment {
  id: string;
  text: string;
}

export interface SentimentResult {
  label: string;
  score: number;
}

export interface AspectSentimentResult {
  aspect: string;
  sentiment: string;
  score: number;
}

export interface TopicResult {
  topic_id: number;
  keywords: string[];
}

export interface CommentAnalysis {
  id: string;
  text: string;
  sentiment: SentimentResult;
  aspects: AspectSentimentResult[];
  topics: number[];
}

export interface AnalysisResponse {
  executive_summary: string;
  overall_sentiment: Record<string, number>;
  topics: TopicResult[];
  analyzed_comments: CommentAnalysis[];
  word_cloud_data: Record<string, number>;
}