import React from 'react';
import { Card } from 'antd';
import { CloudOutlined } from '@ant-design/icons';

interface WordCloudData {
    name: string;
    value: number;
}

interface WordCloudProps {
    title?: string;
    data: WordCloudData[];
    color?: string[];
    height?: number | string;
}

const WordCloud: React.FC<WordCloudProps> = ({
    title = 'Word Cloud',
    data = [],
    color = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16'],
    height = 400,
}) => {
    // Calculate font sizes based on values
    const maxValue = Math.max(...data.map(d => d.value));
    const minValue = Math.min(...data.map(d => d.value));
    const range = maxValue - minValue || 1;

    const getFontSize = (value: number) => {
        const normalized = (value - minValue) / range;
        return 12 + normalized * 36; // Font size between 12px and 48px
    };

    const getOpacity = (value: number) => {
        const normalized = (value - minValue) / range;
        return 0.4 + normalized * 0.6; // Opacity between 0.4 and 1.0
    };

    return (
        <Card
            title={
                <div className="flex items-center gap-2">
                    <CloudOutlined />
                    {title}
                </div>
            }
            className="h-full"
            bodyStyle={{ padding: '20px', height: 'calc(100% - 56px)' }}
        >
            <div style={{ 
                height: typeof height === 'number' ? `${height}px` : height, 
                width: '100%', 
                display: 'flex', 
                flexWrap: 'wrap', 
                alignItems: 'center', 
                justifyContent: 'center',
                gap: '8px',
                padding: '20px'
            }}>
                {data.map((item, index) => (
                    <span
                        key={item.name}
                        style={{
                            fontSize: `${getFontSize(item.value)}px`,
                            color: color[index % color.length],
                            opacity: getOpacity(item.value),
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            display: 'inline-block',
                            margin: '4px'
                        }}
                        title={`${item.name}: ${item.value}`}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'scale(1.1)';
                            e.currentTarget.style.opacity = '1';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'scale(1)';
                            e.currentTarget.style.opacity = getOpacity(item.value);
                        }}
                    >
                        {item.name}
                    </span>
                ))}
            </div>
        </Card>
    );
};

export default WordCloud;

export const defaultWordCloudProps = {
    title: 'Keyword Cloud',
    data: [
        { name: 'Dashboard', value: 100 },
        { name: 'Analytics', value: 85 },
        { name: 'Reports', value: 75 },
        { name: 'Data', value: 70 },
        { name: 'Charts', value: 65 },
        { name: 'Metrics', value: 60 },
        { name: 'KPI', value: 55 },
        { name: 'Performance', value: 50 },
        { name: 'Revenue', value: 45 },
        { name: 'Growth', value: 40 }
    ],
    color: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16'],
    backgroundColor: 'rgba(13, 27, 50, 0.8)',
    borderColor: 'rgba(0, 216, 255, 0.3)',
    borderWidth: 1,
    borderRadius: 8,
    padding: 16
};
