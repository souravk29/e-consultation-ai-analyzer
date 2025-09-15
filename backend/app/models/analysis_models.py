from pydantic import BaseModel
from typing import List, Dict, Optional

class Comment(BaseModel):
    id: str
    text: str

class AnalysisRequest(BaseModel):
    comments: List[Comment]

class SentimentResult(BaseModel):
    label: str # e.g., 'Positive', 'Negative', 'Neutral'
    score: float

class AspectSentimentResult(BaseModel):
    aspect: str
    sentiment: str
    score: float

class TopicResult(BaseModel):
    topic_id: int
    keywords: List[str]

class CommentAnalysis(BaseModel):
    id: str
    text: str
    sentiment: SentimentResult
    aspects: List[AspectSentimentResult]
    topics: List[int] # List of topic IDs this comment belongs to

class AnalysisResponse(BaseModel):
    executive_summary: str
    overall_sentiment: Dict[str, float] # e.g., {'Positive': 0.6, 'Negative': 0.3, 'Neutral': 0.1}
    topics: List[TopicResult]
    analyzed_comments: List[CommentAnalysis]
    word_cloud_data: Dict[str, int]