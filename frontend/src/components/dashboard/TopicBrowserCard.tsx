import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Tag } from 'lucide-react';
import { TopicResult } from '@/lib/types';
import { cn } from '@/lib/utils';

interface TopicBrowserCardProps {
  topics: TopicResult[];
  selectedTopic: number | null;
  onTopicSelect: (topicId: number | null) => void;
}

export const TopicBrowserCard = ({ topics, selectedTopic, onTopicSelect }: TopicBrowserCardProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Tag className="w-5 h-5 mr-2" />
          Topic Browser
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col space-y-2">
          <button
            onClick={() => onTopicSelect(null)}
            className={cn(
              'w-full text-left p-2 rounded-md text-sm',
              selectedTopic === null ? 'bg-blue-100 text-blue-700 font-semibold' : 'hover:bg-gray-100'
            )}
          >
            All Topics
          </button>
          {topics.map(topic => (
            <button
              key={topic.topic_id}
              onClick={() => onTopicSelect(topic.topic_id)}
              className={cn(
                'p-2 rounded-md text-left',
                selectedTopic === topic.topic_id ? 'bg-blue-100 text-blue-700 font-semibold' : 'hover:bg-gray-100'
              )}
            >
              <div className="font-semibold text-sm">Topic {topic.topic_id + 1}</div>
              <div className="text-xs text-gray-500">
                {topic.keywords.join(', ')}
              </div>
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};