import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { CommentAnalysis, TopicResult } from '@/lib/types';
import { MessageSquare, Smile, Frown, Meh, Tag } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CommentListProps {
  comments: CommentAnalysis[];
  topics: TopicResult[];
  selectedTopic: number | null;
}

const SentimentIcon = ({ sentiment }: { sentiment: string }) => {
  if (sentiment === 'Positive') return <Smile className="w-5 h-5 text-green-500" />;
  if (sentiment === 'Negative') return <Frown className="w-5 h-5 text-red-500" />;
  return <Meh className="w-5 h-5 text-amber-500" />;
};

export const CommentList = ({ comments, topics, selectedTopic }: CommentListProps) => {
  const topicMap = new Map(topics.map(t => [t.topic_id, t]));

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <MessageSquare className="w-5 h-5 mr-2" />
          Analyzed Comments
          {selectedTopic !== null && topicMap.has(selectedTopic) && (
            <span className="ml-2 text-sm font-normal text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
              Filtered by: Topic {selectedTopic + 1}
            </span>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
          {comments.map(comment => (
            <div key={comment.id} className="p-3 border rounded-lg bg-gray-50/50">
              <p className="text-gray-800">{comment.text}</p>
              <div className="flex items-center justify-between mt-2 text-sm">
                <div className="flex items-center gap-2">
                  <SentimentIcon sentiment={comment.sentiment.label} />
                  <span className="font-semibold">{comment.sentiment.label}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Tag className="w-4 h-4 text-gray-400" />
                  {comment.topics.map(topicId => (
                    <span key={topicId} className="px-2 py-0.5 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                      Topic {topicId + 1}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};