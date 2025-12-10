import React from 'react';
import ReactECharts from 'echarts-for-react';
import { Card } from 'antd';
import { PieChartOutlined } from '@ant-design/icons';

interface Pie3DData {
    name: string;
    value: number;
}

interface Pie3DChartProps {
    title?: string;
    data: Pie3DData[];
    color?: string[];
    height?: number | string;
    showLegend?: boolean;
    radius?: string | [string, string];
}

const Pie3DChart: React.FC<Pie3DChartProps> = ({
    title = '3D Pie Chart',
    data = [],
    color = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'],
    height = 400,
    showLegend = true,
    radius = ['40%', '70%'],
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
                type: 'pie',
                radius: radius,
                center: ['60%', '50%'],
                roseType: false,
                itemStyle: {
                    borderRadius: 8,
                    borderColor: '#1e293b',
                    borderWidth: 2,
                },
                label: {
                    show: true,
                    formatter: '{b}: {d}%',
                    color: '#fff',
                    fontSize: 12,
                },
                emphasis: {
                    label: {
                        show: true,
                        fontSize: 14,
                        fontWeight: 'bold',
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
                        shadowBlur: 20,
                        shadowOffsetX: 0,
                        shadowColor: 'rgba(0, 0, 0, 0.5)',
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
                    <PieChartOutlined />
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

export default Pie3DChart;

export const defaultPie3DChartProps = {
    title: 'Market Share',
    data: [
        { name: 'Product A', value: 35 },
        { name: 'Product B', value: 25 },
        { name: 'Product C', value: 20 },
        { name: 'Product D', value: 15 },
        { name: 'Product E', value: 5 }
    ],
    backgroundColor: 'rgba(13, 27, 50, 0.8)',
    borderColor: 'rgba(0, 216, 255, 0.3)',
    borderWidth: 1,
    borderRadius: 8,
    padding: 16,
    showLegend: true
};
