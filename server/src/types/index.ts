export interface Task {
    taskId: string;
    tool: 'merge' | 'split' | 'compress';
    createdAt: Date;
}

export interface ProcessOptions {
    taskId: string;
    tool: 'merge' | 'split' | 'compress';
    // Add more specific options here later (e.g., page ranges for split)
}
