'use client';

import { useTransition } from 'react';
import { deleteTaskAction, updateTaskAction } from '@/app/actions/task.actions';
import type { Task } from '@/app/db/schema';

export function TaskItem({ task }: { task: Task }) {
    const [isPending, startTransition] = useTransition();

    const handleToggle = () => {
        startTransition(async () => {
            await updateTaskAction(task.id, { is_completed: !task.is_completed });
        });
    };

    const handleDelete = () => {
        startTransition(async () => {
            await deleteTaskAction(task.id);
        });
    };

    return (
        <div
            className={`flex items-center justify-between rounded-2xl border p-3  ${isPending ? 'opacity-50' : ''
                }`}
        >
            <div className="flex items-center gap-3">
                <input
                    type="checkbox"
                    checked={task.is_completed}
                    onChange={handleToggle}
                    disabled={isPending}
                    className="h-4 w-4 cursor-pointer "
                />
                <div>
                    <p className={task.is_completed ? 'line-through text-gray-400' : 'font-medium'}>
                        {task.title}
                    </p>
                    <p className="text-sm text-gray-500">{task.description}</p>
                </div>
            </div>

            <button
                onClick={handleDelete}
                disabled={isPending}
                className="border-e-white bg-red-600 p-1 px-3 rounded-2xl text-black-600 text-sm hover:font-bold"
            >
                Delete
            </button>
        </div>
    );
}
