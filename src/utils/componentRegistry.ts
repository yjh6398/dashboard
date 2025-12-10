import type { ComponentMetadata, ComponentType } from '../types';

/**
 * Component Registry
 * 组件注册中心 - 管理所有可用组件的元数据
 */
class ComponentRegistry {
    private components: Map<ComponentType, ComponentMetadata> = new Map();

    /**
     * 注册组件
     */
    register(metadata: ComponentMetadata): void {
        this.components.set(metadata.type, metadata);
    }

    /**
     * 批量注册组件
     */
    registerBatch(metadataList: ComponentMetadata[]): void {
        metadataList.forEach(metadata => this.register(metadata));
    }

    /**
     * 获取组件元数据
     */
    get(type: ComponentType): ComponentMetadata | undefined {
        return this.components.get(type);
    }

    /**
     * 获取所有组件
     */
    getAll(): ComponentMetadata[] {
        return Array.from(this.components.values());
    }

    /**
     * 按类别获取组件
     */
    getByCategory(category: string): ComponentMetadata[] {
        return this.getAll().filter(comp => comp.category === category);
    }

    /**
     * 检查组件是否已注册
     */
    has(type: ComponentType): boolean {
        return this.components.has(type);
    }

    /**
     * 获取所有类别
     */
    getCategories(): string[] {
        const categories = new Set(this.getAll().map(comp => comp.category));
        return Array.from(categories);
    }
}

// 创建单例
export const componentRegistry = new ComponentRegistry();

// 注册现有组件
componentRegistry.registerBatch([
    // Charts
    {
        type: 'BarChart',
        category: 'charts',
        name: '柱状图',
        description: '用于展示分类数据的对比',
        icon: 'BarChart2',
        defaultSize: { w: 6, h: 4 },
        defaultProps: {
            title: 'Bar Chart',
            data: [12, 19, 3, 5, 2, 3],
            categories: ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'],
            backgroundColor: 'rgba(13, 27, 50, 0.8)',
            borderColor: 'rgba(0, 216, 255, 0.3)',
            borderWidth: 1,
            borderRadius: 8,
            padding: 16,
            titleColor: '#ffffff'
        }
    },
    {
        type: 'LineChart',
        category: 'charts',
        name: '折线图',
        description: '用于展示数据趋势变化',
        icon: 'TrendingUp',
        defaultSize: { w: 6, h: 4 },
        defaultProps: {
            title: 'Line Chart',
            data: [150, 230, 224, 218, 135, 147, 260],
            categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            backgroundColor: 'rgba(13, 27, 50, 0.8)',
            borderColor: 'rgba(0, 216, 255, 0.3)',
            borderWidth: 1,
            borderRadius: 8,
            padding: 16,
            titleColor: '#ffffff'
        }
    },
    {
        type: 'PieChart',
        category: 'charts',
        name: '饼图',
        description: '用于展示数据占比关系',
        icon: 'PieChart',
        defaultSize: { w: 5, h: 4 },
        defaultProps: {
            title: 'Pie Chart',
            data: [
                { name: 'Category A', value: 335 },
                { name: 'Category B', value: 310 },
                { name: 'Category C', value: 234 },
                { name: 'Category D', value: 135 },
                { name: 'Category E', value: 148 }
            ],
            backgroundColor: 'rgba(13, 27, 50, 0.8)',
            borderColor: 'rgba(0, 216, 255, 0.3)',
            borderWidth: 1,
            borderRadius: 8,
            padding: 16,
            titleColor: '#ffffff',
            showLegend: true,
            legendPosition: 'bottom',
            showLabel: true,
            labelPosition: 'outside'
        }
    },
    // Basic UI
    {
        type: 'Card',
        category: 'basic',
        name: '卡片',
        description: '通用容器卡片',
        icon: 'CreditCard',
        defaultSize: { w: 4, h: 4 },
        defaultProps: {
            title: 'Card Title',
            content: 'Card Content',
            backgroundColor: 'rgba(13, 27, 50, 0.8)',
            borderColor: 'rgba(0, 216, 255, 0.3)',
            borderWidth: 1,
            borderRadius: 8,
            padding: 24,
            titleColor: '#ffffff',
            color: '#ffffff'
        }
    },
    {
        type: 'Text',
        category: 'basic',
        name: '文本',
        description: '显示文本内容',
        icon: 'Type',
        defaultSize: { w: 4, h: 2 },
        defaultProps: {
            text: 'Hello World',
            fontSize: 24,
            color: '#fff'
        }
    },
    {
        type: 'StatCard',
        category: 'stats',
        name: '统计卡片',
        description: '展示关键指标和统计数据',
        icon: 'Activity',
        defaultSize: { w: 3, h: 3 },
        defaultProps: {
            title: 'Total Revenue',
            value: '$45,231',
            trend: 'up',
            trendValue: '+20.1%'
        }
    }
]);

export default componentRegistry;
