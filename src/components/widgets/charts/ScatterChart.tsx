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
                return `${params.seriesName}<br/>${params.name}: (${params.value[0]}, ${params.value[1]})`;
            },
        },
        grid: {
            left: '10%',
            right: '10%',
            top: '20%',
            bottom: '15%',
            containLabel: true
        },
        xAxis: {
            type: 'value',
            name: xAxisName,
            nameLocation: 'middle',
            nameGap: 30,
            nameTextStyle: {
                color: '#94a3b8',
            },
            axisLine: {
                lineStyle: {
                    color: 'rgba(100, 116, 139, 0.3)',
                },
            },
            axisLabel: {
                color: '#94a3b8',
            },
            splitLine: {
                lineStyle: {
                    color: 'rgba(100, 116, 139, 0.1)',
                },
            },
        },
        yAxis: {
            type: 'value',
            name: yAxisName,
            nameLocation: 'middle',
            nameGap: 40,
            nameTextStyle: {
                color: '#94a3b8',
            },
            axisLine: {
                lineStyle: {
                    color: 'rgba(100, 116, 139, 0.3)',
                },
            },
            axisLabel: {
                color: '#94a3b8',
            },
            splitLine: {
                lineStyle: {
                    color: 'rgba(100, 116, 139, 0.1)',
                },
            },
        },
        series: [
            {
                name: title,
                type: 'scatter',
                data: data,
                symbolSize: 8,
                itemStyle: {
                    color: color,
                    opacity: 0.8,
                },
                emphasis: {
                    focus: 'series',
                    itemStyle: {
                        opacity: 1,
                        borderColor: '#fff',
                        borderWidth: 2,
                    },
                },
            },
        ],
        animationDuration: 1000,
    };

    return (
            <div style={{ height: typeof height === 'number' ? `${height}px` : height, width: '100%' }}>
                <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />
            </div>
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
