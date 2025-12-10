import React from 'react';
import type { WidgetProps } from '../../../types';

export const TextWidget: React.FC<WidgetProps> = ({ title, config, style }) => {
    return (
        <div style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: config.color || '#fff',
            fontSize: config.fontSize || 24,
            fontWeight: 'bold',
            ...style
        }}>
            {config.text || title || 'Text Widget'}
        </div>
    );
};

export default TextWidget;
