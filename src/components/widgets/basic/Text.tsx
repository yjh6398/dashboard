import React from 'react';
import type { WidgetProps } from '../../../types';

export const defaultTextProps = {
    text: 'Hello World',
    fontSize: 24,
    color: '#fff'
};

export const TextWidget: React.FC<WidgetProps> = ({ title, config, style }) => {
    return (
        <div style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: config.color || defaultTextProps.color,
            fontSize: config.fontSize || defaultTextProps.fontSize,
            fontWeight: 'bold',
            ...style
        }}>
            {config.text || title || 'Text Widget'}
        </div>
    );
};

export default TextWidget;
