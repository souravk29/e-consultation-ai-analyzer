import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { FileText } from 'lucide-react';

interface ExecutiveSummaryCardProps {
  summary: string;
}

export const ExecutiveSummaryCard = ({ summary }: ExecutiveSummaryCardProps) => (
  <Card>
    <CardHeader>
      <CardTitle className="flex items-center">
        <FileText className="w-5 h-5 mr-2" />
        Executive Summary
      </CardTitle>
    </CardHeader>
    <CardContent>
      <p className="text-gray-700 leading-relaxed">{summary}</p>
    </CardContent>
  </Card>
);