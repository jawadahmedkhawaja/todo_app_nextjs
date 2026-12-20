'use server';

import { revalidatePath } from 'next/cache';
import { db } from '@/app/db';
import { tasksTable } from '@/app/db/schema';
import { eq } from 'drizzle-orm';
import { createTasksSchema, updateTasksSchema } from '../validations/tasks.schema';



// 1. CREATE TASK
export async function createTaskAction(formData: FormData) {

    const parsed = createTasksSchema.safeParse({
        title: formData.get('title'),
        description: formData.get('description'),
    });

    if (!parsed.success) {
        return { error: parsed.error.flatten().fieldErrors };
    }

    await db.insert(tasksTable).values({
        ...parsed.data,
    });

    revalidatePath('/');
    return { success: true };
}

// 2. UPDATE TASK (Title, Description, or Completion)
export async function updateTaskAction(taskId: number, rawData: unknown) {

    const parsed = updateTasksSchema.safeParse(rawData);

    if (!parsed.success) {
        return { error: parsed.error.flatten().fieldErrors };
    }

    await db
        .update(tasksTable)
        .set(parsed.data)
        .where(eq(tasksTable.id, taskId));

    revalidatePath('/');
    return { success: true };
}

// 3. DELETE TASK
export async function deleteTaskAction(taskId: number) {

    await db
        .delete(tasksTable)
        .where(eq(tasksTable.id, taskId));

    revalidatePath('/');
    return { success: true };
}


