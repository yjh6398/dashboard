import React from 'react';

interface StyleTabProps {
    component: any;
    projectId: string;
    updateComponent: (projectId: string, componentId: string, updates: any) => void;
    palettes: Array<{ name: string; colors: string[] }>;
}

/**
 * StyleTab Component
 * 样式选项卡 - 通用样式属性编辑器
 * 适用于所有组件类型
 */
export const StyleTab: React.FC<StyleTabProps> = ({ component, projectId, updateComponent, palettes }) => (
    <>
        {/* Universal Style Properties */}
        <div className="form-group">
            <label className="form-label">背景颜色</label>
            <div className="color-picker-row">
                <div className="color-preview" style={{ background: component.props.backgroundColor || 'transparent' }}>
                    <input
                        type="color"
                        value={component.props.backgroundColor || '#000000'}
                        onChange={(e) => updateComponent(projectId, component.id, {
                            props: { ...component.props, backgroundColor: e.target.value }
                        })}
                        aria-label="Background color picker"
                    />
                </div>
                <input
                    type="text"
                    className="color-input-wrapper"
                    value={component.props.backgroundColor || ''}
                    onChange={(e) => updateComponent(projectId, component.id, {
                        props: { ...component.props, backgroundColor: e.target.value }
                    })}
                    placeholder="transparent"
                    aria-label="Background color value"
                />
            </div>
        </div>

        <div className="form-group">
            <label className="form-label">边框颜色</label>
            <div className="color-picker-row">
                <div className="color-preview" style={{ background: component.props.borderColor || 'transparent' }}>
                    <input
                        type="color"
                        value={component.props.borderColor || '#000000'}
                        onChange={(e) => updateComponent(projectId, component.id, {
                            props: { ...component.props, borderColor: e.target.value }
                        })}
                        aria-label="Border color picker"
                    />
                </div>
                <input
                    type="text"
                    className="color-input-wrapper"
                    value={component.props.borderColor || ''}
                    onChange={(e) => updateComponent(projectId, component.id, {
                        props: { ...component.props, borderColor: e.target.value }
                    })}
                    placeholder="transparent"
                    aria-label="Border color value"
                />
            </div>
        </div>

        <div className="form-row">
            <div className="form-col">
                <div className="form-group">
                    <label className="form-label">边框宽度</label>
                    <input
                        className="form-input"
                        type="number"
                        min="0"
                        max="20"
                        value={component.props.borderWidth || 0}
                        onChange={(e) => updateComponent(projectId, component.id, {
                            props: { ...component.props, borderWidth: parseInt(e.target.value) || 0 }
                        })}
                        aria-label="Border width"
                    />
                </div>
            </div>
            <div className="form-col">
                <div className="form-group">
                    <label className="form-label">圆角</label>
                    <input
                        className="form-input"
                        type="number"
                        min="0"
                        max="50"
                        value={component.props.borderRadius || 0}
                        onChange={(e) => updateComponent(projectId, component.id, {
                            props: { ...component.props, borderRadius: parseInt(e.target.value) || 0 }
                        })}
                        aria-label="Border radius"
                    />
                </div>
            </div>
        </div>

        <div className="form-group">
            <label className="form-label">内边距</label>
            <input
                className="form-input"
                type="number"
                min="0"
                max="100"
                value={component.props.padding || 0}
                onChange={(e) => updateComponent(projectId, component.id, {
                    props: { ...component.props, padding: parseInt(e.target.value) || 0 }
                })}
                aria-label="Padding"
            />
        </div>

        <div className="form-group">
            <label className="form-label">标题颜色</label>
            <div className="color-picker-row">
                <div className="color-preview" style={{ background: component.props.titleColor || '#ffffff' }}>
                    <input
                        type="color"
                        value={component.props.titleColor || '#ffffff'}
                        onChange={(e) => updateComponent(projectId, component.id, {
                            props: { ...component.props, titleColor: e.target.value }
                        })}
                        aria-label="Title color picker"
                    />
                </div>
                <input
                    type="text"
                    className="form-input"
                    value={component.props.titleColor || '#ffffff'}
                    onChange={(e) => updateComponent(projectId, component.id, {
                        props: { ...component.props, titleColor: e.target.value }
                    })}
                    aria-label="Title color value"
                />
            </div>
        </div>

        {/* Color Palette - Only for Chart Components */}
        {(component.type === 'BarChart' || component.type === 'LineChart' || component.type === 'PieChart') && (
            <div className="form-group">
                <label className="form-label">配色方案</label>
                {palettes.map((palette: any) => (
                    <div
                        key={palette.name}
                        className={`palette-option ${component.props.theme === palette.name ? 'active' : ''}`}
                        onClick={() => updateComponent(projectId, component.id, {
                            props: { ...component.props, theme: palette.name, colors: palette.colors }
                        })}
                        role="button"
                        tabIndex={0}
                        aria-label={`${palette.name} color palette`}
                    >
                        <span className="palette-name">{palette.name}</span>
                        <div className="palette-colors">
                            {palette.colors.map((color: string) => (
                                <div
                                    key={color}
                                    className="palette-swatch"
                                    style={{ background: color }}
                                    aria-label={color}
                                />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        )}
    </>
);

export default StyleTab;
