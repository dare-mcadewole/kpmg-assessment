import * as React from 'react'
import useSWR from "swr";
import CreateTask from './components/CreateTask';
import { fetchApi } from './utils/http';

export default function App() {
  const { data, isLoading } = useSWR("tasks", () => {
    return fetchApi("/tasks");
  });
  const tasks = data?.data ?? [];

  return <main style={{ maxWidth: 900, margin: '40px auto', fontFamily: 'system-ui' }}>
    <h1>Task Management Assessment</h1>
    <p>Starter ready. Implement the candidate-paper requirements here.</p>
    {/* TODO: list, form, status update, deletion, loading/error states, and senior filtering/pagination */}
    <CreateTask />

    <hr />

    <h1>TASKS</h1>
    <div>
      <div>
        {isLoading && <p>Loading tasks ...</p>}
        {
          tasks.length ? (
            <ul>
              {
                tasks.map((task) => (
                  <React.Fragment key={task.taskid}>
                    <div>
                      <h3>{task.title}</h3>
                      <p>{task.description}</p>
                      <div>
                        <span>Status: {task.status}</span>
                        <span>&nbsp;&nbsp;|&nbsp;&nbsp;</span>
                        <span>Priority: {task.priority}</span>
                        <span>&nbsp;&nbsp;|&nbsp;&nbsp;</span>
                        <span>Assigned to: {task.assignedto ?? '-'}</span>
                      </div>
                    </div>
                    <hr />
                  </React.Fragment>
                ))
              }
            </ul>
          ) : (
            <p>
              No tasks to show here.
            </p>
          )
        }
      </div>
    </div>
  </main>;
}
