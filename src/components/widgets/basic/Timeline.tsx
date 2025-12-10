import React from 'react';
import { Card, Timeline as AntTimeline } from 'antd';
import { ClockCircleOutlined } from '@ant-design/icons';

interface TimelineItem {
    time: string;
    title: string;
    description?: string;
    color?: string;
    dot?: React.ReactNode;
}

interface TimelineProps {
    title?: string;
    items: TimelineItem[];
    mode?: 'left' | 'right' | 'alternate';
    height?: number | string;
    showTime?: boolean;
}

const Timeline: React.FC<TimelineProps> = ({
    title = 'Timeline',
    items = [],
    mode = 'left',
    height = 300,
    showTime = true,
}) => {
    const timelineItems = items.map((item, index) => ({
        key: index,
        color: item.color || '#3b82f6',
        dot: item.dot || <ClockCircleOutlined style={{ fontSize: '16px' }} />,
        children: (
            <div>
                <div className="font-semibold" style={{ color: '#e2e8f0', marginBottom: '4px' }}>
                    {showTime && (
                        <span className="text-sm" style={{ color: '#94a3b8', marginRight: '8px' }}>
                            {item.time}
                        </span>
                    )}
                    {item.title}
                </div>
                {item.description && (
                    <div className="text-sm" style={{ color: '#94a3b8' }}>
                        {item.description}
                    </div>
                )}
            </div>
        ),
    }));

    return (
        <Card
            title={
                <div className="flex items-center gap-2">
                    <ClockCircleOutlined />
                    {title}
                </div>
            }
            className="h-full"
            bodyStyle={{ padding: '20px', height: 'calc(100% - 56px)', overflow: 'auto' }}
        >
            <div style={{ height: typeof height === 'number' ? `${height}px` : height, overflow: 'auto' }}>
                <AntTimeline
                    mode={mode}
                    items={timelineItems}
                    style={{ color: '#e2e8f0' }}
                />
            </div>
        </Card>
    );
};

export default Timeline;
