import { AnalysisResponse, Comment } from "@/lib/types";

export const MOCK_COMMENTS: Comment[] = [
  { id: 'c1', text: "The new compliance rules are a great step forward, but the penalties seem a bit too harsh for small businesses." },
  { id: 'c2', text: "I strongly support this amendment. It brings much-needed clarity to Section 5." },
  { id: 'c3', text: "This is a horrible proposal. It will increase the cost of doing business and stifle innovation." },
  { id: 'c4', text: "What does clause 8(b) mean for foreign investors? The wording is unclear." },
  { id: 'c5', text: "Good initiative! The focus on corporate governance is commendable." },
  { id: 'c6', text: "The financial penalties mentioned are excessive and should be reconsidered." }
];

export const MOCK_ANALYSIS_RESPONSE: AnalysisResponse = {
  executive_summary: "Overall feedback is mixed. Stakeholders appreciate the move towards clarity and governance but express significant concerns about the harshness of penalties, especially for small businesses. The main topics of discussion are 'compliance rules' and 'financial penalties'.",
  overall_sentiment: {
    "Positive": 0.4,
    "Negative": 0.5,
    "Neutral": 0.1,
  },
  topics: [
    { topic_id: 0, keywords: ["compliance", "rules", "governance", "clarity"] },
    { topic_id: 1, keywords: ["penalty", "harsh", "cost", "excessive"] },
    { topic_id: 2, keywords: ["investor", "foreign", "unclear", "clause"] }
  ],
  analyzed_comments: [
    {
      id: "c1",
      text: "The new compliance rules are a great step forward, but the penalties seem a bit too harsh for small businesses.",
      sentiment: { label: "Neutral", score: 0.6 },
      aspects: [
        { aspect: "compliance rules", sentiment: "Positive", score: 0.9 },
        { aspect: "penalties", sentiment: "Negative", score: 0.95 }
      ],
      topics: [0, 1]
    },
    {
      id: "c2",
      text: "I strongly support this amendment. It brings much-needed clarity to Section 5.",
      sentiment: { label: "Positive", score: 0.98 },
      aspects: [{ aspect: "amendment", sentiment: "Positive", score: 0.98 }],
      topics: [0]
    },
    {
      id: "c3",
      text: "This is a horrible proposal. It will increase the cost of doing business and stifle innovation.",
      sentiment: { label: "Negative", score: 0.99 },
      aspects: [{ aspect: "proposal", sentiment: "Negative", score: 0.99 }],
      topics: [1]
    },
    {
      id: "c4",
      text: "What does clause 8(b) mean for foreign investors? The wording is unclear.",
      sentiment: { label: "Neutral", score: 0.8 },
      aspects: [{ aspect: "clause 8(b)", sentiment: "Neutral", score: 0.8 }],
      topics: [2]
    },
    {
      id: "c5",
      text: "Good initiative! The focus on corporate governance is commendable.",
      sentiment: { label: "Positive", score: 0.95 },
      aspects: [{ aspect: "corporate governance", sentiment: "Positive", score: 0.95 }],
      topics: [0]
    },
    {
      id: "c6",
      text: "The financial penalties mentioned are excessive and should be reconsidered.",
      sentiment: { label: "Negative", score: 0.92 },
      aspects: [{ aspect: "financial penalties", sentiment: "Negative", score: 0.92 }],
      topics: [1]
    }
  ],
  word_cloud_data: {
    "penalties": 5,
    "compliance": 4,
    "rules": 3,
    "business": 3,
    "clarity": 2,
    "cost": 2,
    "support": 1,
    "investors": 1,
    "governance": 1
  }
};