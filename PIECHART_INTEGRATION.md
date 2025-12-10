# PieChart 集成指南

## 需要修改的文件：`src/pages/EditorNew.tsx`

### 1. 导入 PieChart（第13行）

**查找：**
```typescript
import { BarChartWidget, LineChartWidget, TextWidget, StatCardWidget } from '../components/widgets';
```

**替换为：**
```typescript
import { BarChartWidget, LineChartWidget, PieChart, TextWidget, StatCardWidget } from '../components/widgets';
```

---

### 2. 在 renderComponent 中添加 PieChart case（第172-174行之间）

**查找：**
```typescript
            case 'LineChart': 
                return <LineChartWidget {...commonProps} />;
            case 'Text':
```

**替换为：**
```typescript
            case 'LineChart': 
                return <LineChartWidget {...commonProps} />;
            case 'PieChart':
                return <PieChart {...commonProps} />;
            case 'Text':
```

---

### 3. 在 handleAddComponent 中添加 PieChart 配置（第132行之后）

**查找：**
```typescript
                };
                break;
            case 'Container':
```

**替换为：**
```typescript
                };
                break;
            case 'PieChart':
                newComponent.props = {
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
                    legendPosition: 'bottom'
                };
                break;
            case 'Container':
```

---

### 4. 在右键菜单中添加 PieChart 选项（第292行之后）

**查找：**
```typescript
                        <ContextMenu.Item 
                            className="context-menu-item" 
                            onSelect={() => handleAddComponent('LineChart')}
                        >
                            <BarChart2 size={14} className="mr-2" /> Line Chart
                        </ContextMenu.Item>
                        <ContextMenu.Item 
                            className="context-menu-item" 
                            onSelect={() => handleAddComponent('Text')}
                        >
```

**替换为：**
```typescript
                        <ContextMenu.Item 
                            className="context-menu-item" 
                            onSelect={() => handleAddComponent('LineChart')}
                        >
                            <BarChart2 size={14} className="mr-2" /> Line Chart
                        </ContextMenu.Item>
                        <ContextMenu.Item 
                            className="context-menu-item" 
                            onSelect={() => handleAddComponent('PieChart')}
                        >
                            <BarChart2 size={14} className="mr-2" /> Pie Chart
                        </ContextMenu.Item>
                        <ContextMenu.Item 
                            className="context-menu-item" 
                            onSelect={() => handleAddComponent('Text')}
                        >
```

---

## 完成后测试

1. 保存文件
2. 右键点击画布
3. 应该能看到 "Pie Chart" 选项
4. 点击添加饼图

## 如果遇到问题

确保 `src/components/widgets/index.tsx` 文件末尾有：
```typescript
// Export PieChart
export { PieChart } from './charts/PieChart';
```
