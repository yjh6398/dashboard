import React from 'react';
import { Card, Progress } from 'antd';
import { RiseOutlined } from '@ant-design/icons';

interface ProgressBarProps {
    title?: string;
    value: number;
    max?: number;
    status?: 'normal' | 'success' | 'exception' | 'active';
    showInfo?: boolean;
    format?: (percent?: number) => React.ReactNode;
    color?: string;
    height?: number | string;
    strokeWidth?: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({
    title = 'Progress',
    value = 0,
    max = 100,
    status = 'normal',
    showInfo = true,
    format,
    color,
    height = 100,
    strokeWidth = 8,
}) => {
    const percent = Math.round((value / max) * 100);

    return (
        <Card
            title={
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <RiseOutlined />
                        {title}
                    </div>
                    {showInfo && (
                        <span className="text-2xl font-bold" style={{ color: '#e2e8f0' }}>
                            {format ? format(percent) : `${percent}%`}
                        </span>
                    )}
                </div>
            }
            className="h-full"
            bodyStyle={{ padding: '20px', height: 'calc(100% - 56px)', display: 'flex', alignItems: 'center' }}
        >
            <div style={{ width: '100%' }}>
                <Progress
                    percent={percent}
                    status={status}
                    showInfo={false}
                    strokeColor={color}
                    strokeWidth={strokeWidth}
                    style={{ marginBottom: '10px' }}
                />
                <div className="flex justify-between text-sm" style={{ color: '#94a3b8' }}>
                    <span>0</span>
                    <span>{max}</span>
                </div>
            </div>
        </Card>
    );
};

export default ProgressBar;

export const defaultProgressBarProps = {
    title: 'Project Progress',
    value: 75,
    max: 100,
    status: 'active',
    showInfo: true,
    color: '#3b82f6',
    backgroundColor: 'rgba(13, 27, 50, 0.8)',
    borderColor: 'rgba(0, 216, 255, 0.3)',
    borderWidth: 1,
    borderRadius: 8,
    padding: 16
};
