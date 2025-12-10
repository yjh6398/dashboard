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
    height = '100%',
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
            formatter: function (params: any) {
                return `${params.seriesName}<br/>${params.name}: ${params.value}`;
            },
        },
        legend: showLegend ? {
            orient: 'vertical',
            left: 'left',
            textStyle: {
                color: '#94a3b8',
            },
        } : undefined,
        radar: {
            indicator: indicators,
            center: ['50%', '55%'],
            radius: '70%',
            name: {
                textStyle: {
                    color: '#94a3b8',
                },
            },
            axisLine: {
                lineStyle: {
                    color: 'rgba(100, 116, 139, 0.3)',
                },
            },
            splitLine: {
                lineStyle: {
                    color: 'rgba(100, 116, 139, 0.3)',
                },
            },
            splitArea: {
                show: true,
                areaStyle: {
                    color: ['rgba(59, 130, 246, 0.1)', 'rgba(16, 185, 129, 0.1)'],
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
                        opacity: 0.3,
                    },
                })),
                emphasis: {
                    focus: 'series',
                },
            },
        ],
        animationDuration: 1000,
        grid: {
            containLabel: true
        }
    };

    return (
            <div style={{ height: typeof height === 'number' ? `${height}px` : height, width: '100%' }}>
                <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />
            </div>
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
