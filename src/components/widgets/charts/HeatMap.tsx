import React from 'react';
import ReactECharts from 'echarts-for-react';
import { Card } from 'antd';
import { FireOutlined } from '@ant-design/icons';

interface HeatMapProps {
    title?: string;
    data: Array<{ x: number; y: number; value: number }>;
    xAxisData?: string[];
    yAxisData?: string[];
    color?: string[];
    height?: number | string;
}

const HeatMap: React.FC<HeatMapProps> = ({
    title = 'Heat Map',
    data = [],
    xAxisData = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    yAxisData = ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    color = ['#313695', '#4575b4', '#74add1', '#abd9e9', '#e0f3f8', '#ffffcc', '#fee090', '#fdae61', '#f46d43', '#d73027', '#a50026'],
    height = 400,
}) => {
    // Convert data to ECharts format
    const heatmapData = data.map(item => [item.x, item.y, item.value]);

    const option = {
        title: {
            text: title,
            left: 'center',
            textStyle: {
                color: '#e2e8f0',
            },
        },
        tooltip: {
            position: 'top',
            formatter: function(params: any) {
                return `${xAxisData[params.data[0]] || params.data[0]}, ${yAxisData[params.data[1]] || params.data[1]}: ${params.data[2]}`;
            }
        },
        grid: {
            height: '70%',
            top: '10%',
            left: '10%',
            right: '10%',
            bottom: '15%'
        },
        xAxis: {
            type: 'category',
            data: xAxisData,
            splitArea: {
                show: true,
                areaStyle: {
                    color: ['rgba(100, 116, 139, 0.1)', 'rgba(100, 116, 139, 0.2)']
                }
            },
            axisLine: {
                lineStyle: {
                    color: '#64748b',
                },
            },
            axisLabel: {
                color: '#94a3b8',
            },
        },
        yAxis: {
            type: 'category',
            data: yAxisData,
            splitArea: {
                show: true,
                areaStyle: {
                    color: ['rgba(100, 116, 139, 0.1)', 'rgba(100, 116, 139, 0.2)']
                }
            },
            axisLine: {
                lineStyle: {
                    color: '#64748b',
                },
            },
            axisLabel: {
                color: '#94a3b8',
            },
        },
        visualMap: {
            min: 0,
            max: Math.max(...data.map(d => d.value), 10),
            calculable: true,
            orient: 'horizontal',
            left: 'center',
            bottom: '0%',
            textStyle: {
                color: '#94a3b8',
            },
            inRange: {
                color: color,
            }
        },
        series: [{
            name: title,
            type: 'heatmap',
            data: heatmapData,
            label: {
                show: true,
                color: '#fff',
                fontSize: 10,
            },
            emphasis: {
                itemStyle: {
                    shadowBlur: 10,
                    shadowColor: 'rgba(0, 0, 0, 0.5)',
                }
            },
            itemStyle: {
                borderColor: '#1e293b',
                borderWidth: 1,
            }
        }],
        animationDuration: 1000,
    };

    return (
        <Card
            title={
                <div className="flex items-center gap-2">
                    <FireOutlined />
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

export default HeatMap;
