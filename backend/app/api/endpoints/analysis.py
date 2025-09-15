from fastapi import APIRouter, HTTPException
from typing import List

from app.models.analysis_models import AnalysisRequest, AnalysisResponse, CommentAnalysis, TopicResult
from app.services import nlp_service

router = APIRouter()

@router.post("/analyze", response_model=AnalysisResponse)
async def analyze_comments(request: AnalysisRequest):
    """
    Receives a list of comments and returns a full NLP analysis.
    """
    if not request.comments:
        raise HTTPException(status_code=400, detail="No comments provided for analysis.")

    texts = [comment.text for comment in request.comments]
    comment_ids = [comment.id for comment in request.comments]

    # --- Perform Analysis using the NLP Service ---

    # 1. Topic Modeling (run once on all texts)
    topics, comment_topic_assignments = nlp_service.perform_topic_modeling(texts)

    # 2. Individual Comment Analysis
    analyzed_comments = []
    sentiments = []
    for i, comment in enumerate(request.comments):
        sentiment = nlp_service.analyze_sentiment(comment.text)
        sentiments.append(sentiment['label'])
        
        aspects = nlp_service.analyze_aspect_sentiment(comment.text)
        
        analysis = CommentAnalysis(
            id=comment.id,
            text=comment.text,
            sentiment=sentiment,
            aspects=aspects,
            topics=comment_topic_assignments[i]
        )
        analyzed_comments.append(analysis)

    # 3. Aggregate Analysis
    overall_sentiment_counts = {label: sentiments.count(label) for label in set(sentiments)}
    total_comments = len(sentiments)
    overall_sentiment_dist = {k: v / total_comments for k, v in overall_sentiment_counts.items()}
    
    # 4. Executive Summary
    summary = nlp_service.generate_executive_summary(texts)

    # 5. Word Cloud Data
    word_cloud_data = nlp_service.generate_word_cloud_data(texts)

    return AnalysisResponse(
        executive_summary=summary,
        overall_sentiment=overall_sentiment_dist,
        topics=topics,
        analyzed_comments=analyzed_comments,
        word_cloud_data=word_cloud_data,
    )