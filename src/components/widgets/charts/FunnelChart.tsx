import React from 'react';
import ReactECharts from 'echarts-for-react';
import { Card } from 'antd';
import { FilterOutlined } from '@ant-design/icons';

interface FunnelData {
    name: string;
    value: number;
}

interface FunnelChartProps {
    title?: string;
    data: FunnelData[];
    color?: string[];
    height?: number | string;
    showLegend?: boolean;
}

const FunnelChart: React.FC<FunnelChartProps> = ({
    title = 'Funnel Chart',
    data = [],
    color = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'],
    height = 400,
    showLegend = true,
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
            trigger: 'item',
            formatter: '{a} <br/>{b}: {c} ({d}%)',
        },
        legend: showLegend ? {
            orient: 'vertical',
            left: 'left',
            textStyle: {
                color: '#94a3b8',
            },
        } : undefined,
        series: [
            {
                name: title,
                type: 'funnel',
                left: '25%',
                top: 60,
                bottom: 60,
                width: '50%',
                min: 0,
                max: Math.max(...data.map(d => d.value), 100),
                minSize: '0%',
                maxSize: '100%',
                sort: 'descending',
                gap: 2,
                label: {
                    show: true,
                    position: 'inside',
                    formatter: '{b}: {c}',
                    color: '#fff',
                    fontSize: 12,
                },
                labelLine: {
                    length: 10,
                    lineStyle: {
                        width: 1,
                        type: 'solid',
                    },
                },
                itemStyle: {
                    borderColor: '#1e293b',
                    borderWidth: 1,
                },
                emphasis: {
                    label: {
                        fontSize: 14,
                    },
                    itemStyle: {
                        shadowBlur: 10,
                        shadowOffsetX: 0,
                        shadowColor: 'rgba(0, 0, 0, 0.5)',
                    },
                },
                data: data.map((item, index) => ({
                    value: item.value,
                    name: item.name,
                    itemStyle: {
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
                    <FilterOutlined />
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

export default FunnelChart;

export const defaultFunnelChartProps = {
    title: 'Conversion Funnel',
    data: [
        { name: 'Visitors', value: 1000 },
        { name: 'Sign-ups', value: 600 },
        { name: 'Active Users', value: 350 },
        { name: 'Premium Users', value: 150 },
        { name: 'VIP Users', value: 50 }
    ],
    backgroundColor: 'rgba(13, 27, 50, 0.8)',
    borderColor: 'rgba(0, 216, 255, 0.3)',
    borderWidth: 1,
    borderRadius: 8,
    padding: 16,
    showLegend: true
};
