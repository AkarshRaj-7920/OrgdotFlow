export type WorkspaceCategory = 'owned' | 'shared' | 'archived';
export type WorkspaceFilter = 'all' | WorkspaceCategory;
export type WorkspaceSort = 'recent' | 'name' | 'projects';
export type NotificationType = 'member' | 'deadline' | 'task' | 'payment' | 'invite';

export interface Workspace {
    id: string;
    initials: string;
    name: string;
    organization: string;
    category: WorkspaceCategory;
    description: string;
    members: number;
    projects: number;
    lastActive: string;
    recent: number;
    status: 'Active' | 'Review' | 'Archived' | 'Shared';
    accent: 'amber' | 'midnight' | 'sky' | 'plain';
    featured?: boolean;
}

export interface Notification { id: string; type: NotificationType; title: string; emphasis?: string; context: string; time: string; unread: boolean; }

export interface User { name: string; role: string; email: string; initials: string; }
