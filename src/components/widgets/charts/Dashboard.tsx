import React from 'react';
import ReactECharts from 'echarts-for-react';
import { Card } from 'antd';
import { DashboardOutlined } from '@ant-design/icons';

interface DashboardProps {
    title?: string;
    value: number;
    max?: number;
    min?: number;
    unit?: string;
    color?: string;
    height?: number | string;
}

export const Dashboard: React.FC<DashboardProps> = ({
    title = 'Dashboard',
    value = 0,
    max = 100,
    min = 0,
    unit = '',
    color = '#3b82f6',
    height = 300,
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
            formatter: `{a} <br/>{b} : {c}${unit}`,
        },
        series: [
            {
                name: 'Value',
                type: 'gauge',
                min,
                max,
                splitNumber: 10,
                radius: '80%',
                axisLine: {
                    lineStyle: {
                        width: 3,
                        color: [[0.3, '#ff6b6b'], [0.7, '#ffd43b'], [1, color]],
                    },
                },
                pointer: {
                    itemStyle: {
                        color: 'auto',
                    },
                },
                axisTick: {
                    distance: -30,
                    length: 8,
                    lineStyle: {
                        color: '#fff',
                        width: 2,
                    },
                },
                splitLine: {
                    distance: -30,
                    length: 30,
                    lineStyle: {
                        color: '#fff',
                        width: 4,
                    },
                },
                axisLabel: {
                    color: '#94a3b8',
                    distance: 40,
                    formatter: function (value: number) {
                        return value + unit;
                    },
                },
                detail: {
                    valueAnimation: true,
                    formatter: function (value: number) {
                        return '{value|' + value.toFixed(1) + '}{unit|' + unit + '}';
                    },
                    rich: {
                        value: {
                            fontSize: 20,
                            fontWeight: 'bolder',
                            color: '#fff',
                        },
                        unit: {
                            fontSize: 14,
                            color: '#94a3b8',
                            padding: [0, 0, 0, 10],
                        },
                    },
                    offsetCenter: [0, '70%'],
                },
                data: [{ value, name: title }],
            },
        ],
    };

    return (
        <Card
            title={
                <div className="flex items-center gap-2">
                    <DashboardOutlined />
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

export default Dashboard;

export const defaultDashboardProps = {
    title: 'Performance Dashboard',
    value: 75,
    max: 100,
    min: 0,
    unit: '%',
    color: '#3b82f6',
    backgroundColor: 'rgba(13, 27, 50, 0.8)',
    borderColor: 'rgba(0, 216, 255, 0.3)',
    borderWidth: 1,
    borderRadius: 8,
    padding: 16
};
