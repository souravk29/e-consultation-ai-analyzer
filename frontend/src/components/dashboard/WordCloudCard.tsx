import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Cloud } from 'lucide-react';

interface WordCloudCardProps {
  wordCloudData: Record<string, number>;
}

// A simple component to render word cloud data without a library
export const WordCloudCard = ({ wordCloudData }: WordCloudCardProps) => {
  const sortedWords = Object.entries(wordCloudData).sort(([, a], [, b]) => b - a);
  const maxFreq = sortedWords.length > 0 ? sortedWords[0][1] : 1;

  const getFontSize = (freq: number) => {
    const size = 12 + (freq / maxFreq) * 24; // Scale font size
    return `${Math.max(12, size)}px`;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Cloud className="w-5 h-5 mr-2" />
          Keyword Cloud
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          {sortedWords.map(([word, freq]) => (
            <span
              key={word}
              style={{ fontSize: getFontSize(freq), fontWeight: Math.max(400, (freq / maxFreq) * 700) }}
              className="text-gray-700"
            >
              {word}
            </span>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};