import * as React from 'react'
import useSWR from "swr";
import CreateTask from './components/CreateTask';
import { fetchApi } from './utils/http';

export default function App() {
  const [status, setStatus] = React.useState('');
  const { data, isLoading } = useSWR(["tasks", status], () => {
    return fetchApi(!status ? '/tasks' : `/tasks?status=${status}`);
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
      <section>
        <h6>FILTERS</h6>
        <p>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}>
            <option value="">All</option>
            <option value='pending'>Pending</option>
            <option value='completed'>Completed</option>
          </select>
        </p>
      </section>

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
