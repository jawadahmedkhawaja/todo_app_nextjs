'use client';

import { useActionState, useRef } from 'react';
import { createTaskAction } from '@/app/actions/task.actions';

export function TaskForm() {
    const formRef = useRef<HTMLFormElement>(null);

    const [state, formAction, isPending] = useActionState(
        async (_prevState: unknown, formData: FormData) => {
            const result = await createTaskAction(formData);
            if (result?.success) {
                formRef.current?.reset();
            }
            return result;
        },
        null
    );

    return (
        <form ref={formRef} action={formAction} className="flex flex-col gap-6 mb-6">
            <div>
                <input
                    name="title"
                    placeholder="Task title..."
                    className="w-full border p-2 rounded-2xl"
                />
                {state?.error?.title && (
                    <p className="text-red-500 text-sm mt-1">{state.error.title[0]}</p>
                )}
            </div>

            <div>
                <input
                    name="description"
                    placeholder="Task description..."
                    className="w-full border p-2 rounded-2xl"
                />
                {state?.error?.description && (
                    <p className="text-red-500 text-sm mt-1">{state.error.description[0]}</p>
                )}
            </div>

            <button
                type="submit"
                disabled={isPending}
                className="bg-black hover:bg-blue-600 hover:border-e-black shadow-4xl text-white px-4 py-2 rounded-2xl disabled:opacity-50"
            >
                {isPending ? 'Adding...' : 'Add Task'}
            </button>
        </form>
    );
}
