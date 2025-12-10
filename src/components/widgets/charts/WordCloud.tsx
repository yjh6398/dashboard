import React from 'react';
import ReactECharts from 'echarts-for-react';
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
    minSize?: number;
    maxSize?: number;
}

const WordCloud: React.FC<WordCloudProps> = ({
    title = 'Word Cloud',
    data = [],
    color = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16'],
    height = 400,
    minSize = 12,
    maxSize = 60,
}) => {
    const option = {
        title: {
            text: title,
            left: 'center',
            textStyle: {
                color: '#e2e8f0',
            },
        },
        tooltip: {
            show: true,
            formatter: '{b}: {c}',
        },
        series: [
            {
                type: 'wordCloud',
                shape: 'circle',
                keepAspect: false,
                left: 'center',
                top: 'center',
                width: '70%',
                height: '80%',
                right: null,
                bottom: null,
                sizeRange: [minSize, maxSize],
                rotationRange: [-90, 90],
                rotationStep: 45,
                gridSize: 8,
                drawOutOfBound: false,
                layoutAnimation: true,
                textStyle: {
                    fontFamily: 'sans-serif',
                    fontWeight: 'bold',
                },
                emphasis: {
                    focus: 'self',
                    textStyle: {
                        shadowBlur: 10,
                        shadowColor: '#333',
                    },
                },
                data: data.map((item, index) => ({
                    name: item.name,
                    value: item.value,
                    textStyle: {
                        color: color[index % color.length],
                    },
                })),
            },
        ],
        animationDuration: 1000,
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
            bodyStyle={{ padding: 0, height: 'calc(100% - 56px)' }}
        >
            <div style={{ height: typeof height === 'number' ? `${height}px` : height }}>
                <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />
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
    backgroundColor: 'rgba(13, 27, 50, 0.8)',
    borderColor: 'rgba(0, 216, 255, 0.3)',
    borderWidth: 1,
    borderRadius: 8,
    padding: 16
};
