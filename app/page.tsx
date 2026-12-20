import { TaskForm } from '@/app/components/TaskForm';
import { TaskItem } from '@/app/components/TaskItem';
import { getAllTasks } from './db/queries';

export default async function HomePage() {
  const tasks = await getAllTasks();

  return (
    <main className="w-full p-6">
      <h1 className="place-item text-2xl font-bold mb-6">My Tasks</h1>
      <div className="flex flex-col md:flex-row items-start justify-between w-full">
        {/* Pushed to the far start (left) */}
        <div className="w-full md:w-96">
          <TaskForm />
        </div>

        {/* Pushed to the far end (right) */}
        <div className="w-full md:w-1/2 flex flex-col gap-2">
          {tasks.length === 0 ? (
            <p className="text-gray-500">No tasks yet. Add one!</p>
          ) : (
            tasks.map((task) => <TaskItem key={task.id} task={task} />)
          )}
        </div>
      </div>
    </main>
  );
}
