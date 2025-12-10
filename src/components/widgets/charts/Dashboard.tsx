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
            top: '15%',
            textStyle: {
                color: '#e2e8f0',
                fontSize: 16,
            },
        },
        series: [
            {
                name: title,
                type: 'gauge',
                center: ['50%', '60%'],
                radius: '75%',
                min: min,
                max: max,
                splitNumber: 5,
                progress: {
                    show: true,
                    width: 18,
                    itemStyle: {
                        color: color,
                    },
                },
                axisLine: {
                    lineStyle: {
                        width: 18,
                        color: [[1, 'rgba(100, 116, 139, 0.2)']],
                    },
                },
                axisTick: {
                    show: false,
                },
                splitLine: {
                    show: false,
                },
                axisLabel: {
                    show: true,
                    distance: 25,
                    color: '#94a3b8',
                    fontSize: 12,
                },
                anchor: {
                    show: true,
                    showAbove: true,
                    size: 12,
                    itemStyle: {
                        borderWidth: 10,
                        borderColor: color,
                    },
                },
                pointer: {
                    icon: 'path://M2090.36389,615.30999 L2090.36389,615.30999 C2091.48372,615.30999 2092.40383,616.194028 2092.44859,617.312956 L2096.90698,728.755929 C2097.05155,732.369577 2094.2393,735.416212 2090.62566,735.56078 C2090.53845,735.564269 2090.45117,735.566014 2090.36389,735.566014 L2090.36389,735.566014 C2086.74736,735.566014 2083.81557,732.63423 2083.81557,729.017692 C2083.81557,728.930412 2083.81732,728.84314 2083.82081,728.755929 L2088.2792,617.312956 C2088.32396,616.194028 2089.24407,615.30999 2090.36389,615.30999 Z',
                    width: 8,
                    length: '75%',
                    offsetCenter: [0, '5%'],
                },
                detail: {
                    valueAnimation: true,
                    width: '60%',
                    lineHeight: 40,
                    borderRadius: 8,
                    offsetCenter: [0, '-15%'],
                    fontSize: 20,
                    fontWeight: 'bold',
                    formatter: '{value}' + unit,
                    color: '#e2e8f0',
                },
                data: [
                    {
                        value: value,
                    },
                ],
            },
        ],
    };

    return (
            <div style={{ height: typeof height === 'number' ? `${height}px` : height, width: '100%' }}>
                <ReactECharts option={option} style={{ height: '100%', width: '100%' }} />
            </div>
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
