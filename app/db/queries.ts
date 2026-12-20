import { db } from '@/app/db';
import { tasksTable } from '@/app/db/schema';

export async function getAllTasks() {
    return await db
        .select()
        .from(tasksTable)
}
