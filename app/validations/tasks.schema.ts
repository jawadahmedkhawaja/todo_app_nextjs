import { z } from 'zod';

// Schema for creating a new task
export const createTasksSchema = z.object({
    title: z
        .string()
        .min(1, 'Task cannot be empty')
        .max(255, 'Title must be 255 characters or less'),
    description: z
        .string()
        .min(1, 'Task Description cannot be empty')
        .max(255, 'Description must be 255 characters or less'),
});

// Schema for updating an existing task
export const updateTasksSchema = z.object({
    title: z
        .string()
        .min(1, 'Task cannot be empty')
        .max(255, 'Title must be 255 characters or less')
        .optional(),
    description: z
        .string()
        .min(1, 'Task Description cannot be empty')
        .max(255, 'Description must be 255 characters or less')
        .optional(),
    is_completed: z.boolean().optional(),
});

// Export inferred TypeScript types
export type CreateTaskInput = z.infer<typeof createTasksSchema>;
export type UpdateTaskInput = z.infer<typeof updateTasksSchema>;
