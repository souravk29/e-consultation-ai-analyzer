import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { Smile, Frown, Meh } from 'lucide-react';

interface SentimentPieChartCardProps {
  sentimentDistribution: Record<string, number>;
}

const COLORS: Record<string, string> = {
  Positive: '#22c55e', // green-500
  Negative: '#ef4444', // red-500
  Neutral: '#f59e0b',  // amber-500
};

export const SentimentPieChartCard = ({ sentimentDistribution }: SentimentPieChartCardProps) => {
  const data = Object.entries(sentimentDistribution).map(([name, value]) => ({
    name,
    value: Math.round(value * 100),
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          Overall Sentiment
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div style={{ width: '100%', height: 250 }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                {data.map((entry) => (
                  <Cell key={`cell-${entry.name}`} fill={COLORS[entry.name] || '#cccccc'} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => `${value}%`} />
              <Legend iconType="circle" />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};