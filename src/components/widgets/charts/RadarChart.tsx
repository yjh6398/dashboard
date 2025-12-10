import React from 'react';
import ReactECharts from 'echarts-for-react';
import { Card } from 'antd';
import { RadarChartOutlined } from '@ant-design/icons';

interface RadarData {
    name: string;
    value: number[];
}

interface RadarChartProps {
    title?: string;
    data: RadarData[];
    indicators: Array<{ name: string; max: number }>;
    color?: string[];
    height?: number | string;
    showLegend?: boolean;
}

const RadarChart: React.FC<RadarChartProps> = ({
    title = 'Radar Chart',
    data = [],
    indicators = [],
    color = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'],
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
            formatter: function(params: any) {
                return `${params.name}: ${params.value}`;
            }
        },
        legend: showLegend ? {
            data: data.map(item => item.name),
            orient: 'horizontal',
            left: 'center',
            top: 'bottom',
            textStyle: {
                color: '#94a3b8',
            },
        } : undefined,
        radar: {
            indicator: indicators,
            shape: 'polygon',
            splitNumber: 4,
            axisName: {
                color: '#94a3b8',
                fontSize: 12,
            },
            splitLine: {
                lineStyle: {
                    color: 'rgba(100, 116, 139, 0.2)',
                },
            },
            splitArea: {
                show: true,
                areaStyle: {
                    color: [
                        'rgba(59, 130, 246, 0.05)',
                        'rgba(59, 130, 246, 0.1)',
                        'rgba(59, 130, 246, 0.15)',
                        'rgba(59, 130, 246, 0.2)',
                    ],
                },
            },
            axisLine: {
                lineStyle: {
                    color: 'rgba(100, 116, 139, 0.3)',
                },
            },
        },
        series: [
            {
                name: title,
                type: 'radar',
                data: data.map((item, index) => ({
                    value: item.value,
                    name: item.name,
                    itemStyle: {
                        color: color[index % color.length],
                    },
                    areaStyle: {
                        color: {
                            type: 'linear',
                            x: 0,
                            y: 0,
                            x2: 0,
                            y2: 1,
                            colorStops: [
                                {
                                    offset: 0,
                                    color: `${color[index % color.length]}40`,
                                },
                                {
                                    offset: 1,
                                    color: `${color[index % color.length]}10`,
                                },
                            ],
                        },
                    },
                    lineStyle: {
                        color: color[index % color.length],
                        width: 2,
                    },
                })),
                emphasis: {
                    lineStyle: {
                        width: 4,
                    },
                    areaStyle: {
                        color: `${color[0]}60`,
                    },
                },
            },
        ],
        animationDuration: 1000,
    };

    return (
        <Card
            title={
                <div className="flex items-center gap-2">
                    <RadarChartOutlined />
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

export default RadarChart;

export const defaultRadarChartProps = {
    title: 'Performance Radar',
    data: [
        { name: 'Team A', value: [80, 90, 75, 85, 70] },
        { name: 'Team B', value: [65, 75, 80, 70, 85] }
    ],
    indicators: [
        { name: 'Speed', max: 100 },
        { name: 'Quality', max: 100 },
        { name: 'Efficiency', max: 100 },
        { name: 'Innovation', max: 100 },
        { name: 'Collaboration', max: 100 }
    ],
    backgroundColor: 'rgba(13, 27, 50, 0.8)',
    borderColor: 'rgba(0, 216, 255, 0.3)',
    borderWidth: 1,
    borderRadius: 8,
    padding: 16,
    showLegend: true
};
