import React from 'react';
import ReactECharts from 'echarts-for-react';
import { Card } from 'antd';
import { DotChartOutlined } from '@ant-design/icons';

interface ScatterData {
    value: [number, number];
    name?: string;
}

interface ScatterChartProps {
    title?: string;
    data: ScatterData[];
    xAxisName?: string;
    yAxisName?: string;
    color?: string;
    height?: number | string;
}

const ScatterChart: React.FC<ScatterChartProps> = ({
    title = 'Scatter Chart',
    data = [],
    xAxisName = 'X Axis',
    yAxisName = 'Y Axis',
    color = '#3b82f6',
    height = 400,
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
                return `${params.name || 'Point'}<br/>${xAxisName}: ${params.value[0]}<br/>${yAxisName}: ${params.value[1]}`;
            },
        },
        grid: {
            left: '3%',
            right: '7%',
            bottom: '3%',
            containLabel: true,
        },
        xAxis: {
            type: 'value',
            name: xAxisName,
            nameTextStyle: {
                color: '#94a3b8',
            },
            axisLine: {
                lineStyle: {
                    color: '#64748b',
                },
            },
            axisLabel: {
                color: '#94a3b8',
            },
            splitLine: {
                lineStyle: {
                    color: 'rgba(100, 116, 139, 0.2)',
                },
            },
        },
        yAxis: {
            type: 'value',
            name: yAxisName,
            nameTextStyle: {
                color: '#94a3b8',
            },
            axisLine: {
                lineStyle: {
                    color: '#64748b',
                },
            },
            axisLabel: {
                color: '#94a3b8',
            },
            splitLine: {
                lineStyle: {
                    color: 'rgba(100, 116, 139, 0.2)',
                },
            },
        },
        series: [
            {
                name: title,
                type: 'scatter',
                data: data.map(item => ({
                    value: item.value,
                    name: item.name,
                })),
                symbolSize: 8,
                itemStyle: {
                    color: color,
                    borderColor: '#1e293b',
                    borderWidth: 1,
                },
                emphasis: {
                    focus: 'series',
                    itemStyle: {
                        borderColor: color,
                        borderWidth: 2,
                        shadowBlur: 10,
                        shadowColor: color,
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
                    <DotChartOutlined />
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

export default ScatterChart;

export const defaultScatterChartProps = {
    title: 'Correlation Analysis',
    data: [
        { value: [10, 20], name: 'Point A' },
        { value: [15, 25], name: 'Point B' },
        { value: [20, 30], name: 'Point C' },
        { value: [25, 35], name: 'Point D' },
        { value: [30, 40], name: 'Point E' },
        { value: [35, 45], name: 'Point F' },
        { value: [40, 50], name: 'Point G' },
        { value: [45, 55], name: 'Point H' }
    ],
    xAxisName: 'X Value',
    yAxisName: 'Y Value',
    color: '#3b82f6',
    backgroundColor: 'rgba(13, 27, 50, 0.8)',
    borderColor: 'rgba(0, 216, 255, 0.3)',
    borderWidth: 1,
    borderRadius: 8,
    padding: 16
};
