import { create } from 'zustand';
import type { Project, ComponentConfig } from '../types';
import { v4 as uuidv4 } from 'uuid';

interface AppState {
    projects: Project[];
    currentProject: Project | null;

    selectedComponentId: string | null;
    // Actions
    addProject: (name: string, description?: string) => void;
    deleteProject: (id: string) => void;
    setCurrentProject: (id: string) => void;
    selectComponent: (id: string | null) => void;
    updateProjectConfig: (projectId: string, updates: Partial<Project['config']>) => void;
    addComponent: (projectId: string, component: ComponentConfig) => void;
    updateComponent: (projectId: string, componentId: string, updates: Partial<ComponentConfig>) => void;
    updateComponentLayout: (projectId: string, layout: ComponentConfig['layout'][]) => void;
    removeComponent: (projectId: string, componentId: string) => void;
}

// Mock initial data
const initialProjects: Project[] = [
    {
        id: '1',
        name: 'Sales Dashboard',
        description: 'Q4 Sales Performance Overview',
        createdAt: Date.now(),
        updatedAt: Date.now(),
        config: {
            width: 1920,
            height: 1080,
            backgroundColor: '#0f172a',
            components: []
        }
    }
];

export const useStore = create<AppState>((set) => ({
    projects: initialProjects,
    currentProject: null,
    selectedComponentId: null,

    addProject: (name, description) => set((state) => {
        const newProject: Project = {
            id: uuidv4(),
            name,
            description,
            createdAt: Date.now(),
            updatedAt: Date.now(),
            config: {
                width: 1920,
                height: 1080,
                backgroundColor: '#0f172a',
                components: []
            }
        };
        return { projects: [...state.projects, newProject] };
    }),

    deleteProject: (id) => set((state) => ({
        projects: state.projects.filter((p) => p.id !== id),
        currentProject: state.currentProject?.id === id ? null : state.currentProject
    })),

    setCurrentProject: (id) => set((state) => ({
        currentProject: state.projects.find((p) => p.id === id) || null,
        selectedComponentId: null
    })),

    selectComponent: (id) => set({ selectedComponentId: id }),

    updateProjectConfig: (projectId, updates) => set((state) => ({
        projects: state.projects.map((p) =>
            p.id === projectId ? { ...p, config: { ...p.config, ...updates }, updatedAt: Date.now() } : p
        ),
        currentProject: state.currentProject?.id === projectId
            ? { ...state.currentProject, config: { ...state.currentProject.config, ...updates }, updatedAt: Date.now() }
            : state.currentProject
    })),

    addComponent: (projectId, component) => set((state) => {
        const updateFn = (p: Project) => ({
            ...p,
            config: {
                ...p.config,
                components: [...p.config.components, component]
            },
            updatedAt: Date.now()
        });

        return {
            projects: state.projects.map((p) => p.id === projectId ? updateFn(p) : p),
            currentProject: state.currentProject?.id === projectId ? updateFn(state.currentProject) : state.currentProject
        };
    }),

    updateComponent: (projectId, componentId, updates) => set((state) => {
        const updateFn = (p: Project) => ({
            ...p,
            config: {
                ...p.config,
                components: p.config.components.map((c) => c.id === componentId ? { ...c, ...updates } : c)
            },
            updatedAt: Date.now()
        });

        return {
            projects: state.projects.map((p) => p.id === projectId ? updateFn(p) : p),
            currentProject: state.currentProject?.id === projectId ? updateFn(state.currentProject) : state.currentProject
        };
    }),

    updateComponentLayout: (projectId, layouts) => set((state) => {
        const updateFn = (p: Project) => {
            const newComponents = p.config.components.map(c => {
                const layoutUpdate = layouts.find(l => l.i === c.id);
                if (layoutUpdate) {
                    return { ...c, layout: { ...c.layout, ...layoutUpdate } };
                }
                return c;
            });
            return {
                ...p,
                config: { ...p.config, components: newComponents },
                updatedAt: Date.now()
            };
        };

        return {
            projects: state.projects.map((p) => p.id === projectId ? updateFn(p) : p),
            currentProject: state.currentProject?.id === projectId ? updateFn(state.currentProject) : state.currentProject
        };
    }),

    removeComponent: (projectId, componentId) => set((state) => {
        const updateFn = (p: Project) => ({
            ...p,
            config: {
                ...p.config,
                components: p.config.components.filter((c) => c.id !== componentId)
            },
            updatedAt: Date.now()
        });

        return {
            projects: state.projects.map((p) => p.id === projectId ? updateFn(p) : p),
            currentProject: state.currentProject?.id === projectId ? updateFn(state.currentProject) : state.currentProject,
            selectedComponentId: state.selectedComponentId === componentId ? null : state.selectedComponentId
        };
    })
}));
