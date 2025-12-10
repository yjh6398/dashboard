import React from 'react';

export interface Project {
    id: string;
    name: string;
    description?: string;
    thumbnail?: string;
    createdAt: number;
    updatedAt: number;
    config: PageConfig;
}

export interface PageConfig {
    width: number;
    height: number;
    backgroundColor: string;
    backgroundImage?: string;
    components: ComponentConfig[];
}

export interface ComponentConfig {
    id: string;
    type: ComponentType;
    layout: LayoutConfig;
    props: Record<string, any>;
    title?: string;
}

export interface LayoutConfig {
    x: number;
    y: number;
    w: number;
    h: number;
    i: string;
}

export type ComponentType =
    // Charts
    | 'BarChart'
    | 'LineChart'
    | 'PieChart'
    | 'AreaChart'
    | 'ScatterChart'
    | 'GaugeChart'
    | 'RadarChart'
    | 'HeatmapChart'
    | 'TreemapChart'
    // Basic UI
    | 'Text'
    | 'Heading'
    | 'Paragraph'
    | 'Card'
    | 'Panel'
    | 'Divider'
    // Data Display
    | 'Table'
    | 'List'
    | 'Progress'
    // Interactive
    | 'Button'
    | 'Input'
    | 'Select'
    | 'DatePicker'
    | 'Tabs'
    // Media
    | 'Image'
    | 'Video'
    | 'Icon'
    // Layout
    | 'Container'
    | 'Row'
    | 'Column'
    | 'Flex'
    | 'Grid'
    // Stats
    | 'StatCard';

// Component category for organization
export type ComponentCategory =
    | 'charts'
    | 'basic'
    | 'data'
    | 'interactive'
    | 'media'
    | 'layout'
    | 'stats';

// Component metadata for registration
export interface ComponentMetadata {
    type: ComponentType;
    category: ComponentCategory;
    name: string;
    description: string;
    icon: string;
    defaultSize: { w: number; h: number };
    defaultProps?: Record<string, any>;
}

export interface WidgetProps {
    id: string;
    title?: string;
    config: any;
    style?: React.CSSProperties;
}
