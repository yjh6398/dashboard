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

export type ComponentType = 'BarChart' | 'LineChart' | 'PieChart' | 'Text' | 'Image' | 'Container';
