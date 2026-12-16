import React, { useCallback, useState } from 'react'
import Field from './Field'
import { fetchApi } from '../utils/http';

const DEFAULT_VALUES = {
  Title: '',
  Description: '',
  AssignedTo: '',
  Status: '',
  Priority: '',
  EstimatedHours: '',
}
export default function CreateTask({ onCreate }) {
  const [show, setShow] = useState(false);
  const [task, setTask] = useState(DEFAULT_VALUES);

  const [processing, setProcessing] = useState(true);
  const createTask = useCallback(async () => {
    try {
      setProcessing(true)
      // TODO: Should normally validate fields
      const payload = {
        ...task,
        AssignedTo: task.AssignedTo ? task.AssignedTo : undefined,
        EstimatedHours: +task.EstimatedHours
      }
      const newTask = await fetchApi('/tasks', {
        method: 'POST',
        body: JSON.stringify(payload),
        headers: {
          'Content-Type': 'application/json'
        }
      })

      if (newTask.success) {
        alert('Task created successfully')
        setTask(DEFAULT_VALUES);
        onCreate?.(newTask.data)
      } else {
        alert('Could not create task')
      }
    } catch (e) {
      alert(String(e))
    } finally {
      setProcessing(false)
    }
  }, [task])

  return (
    <div>
      <div style={{ textAlign: 'right' }}>
        <button onClick={() => setShow(!show)}>
          {show ? 'Close' : 'Create task'}
        </button>
      </div>

      {
        show && (
          <div className=''>
            <h5>CREATE TASK</h5>
            <Field label='Title'>
              <input
                value={task.Title}
                onChange={(e) => setTask({ ...task, Title: e.target.value })}
              />
            </Field>

            <Field label='Description'>
              <textarea
                value={task.Description}
                onChange={(e) => setTask({ ...task, Description: e.target.value })}
              ></textarea>
            </Field>

            <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
              <Field label="Estimated Hours">
                <input
                  type='number'
                  value={task.EstimatedHours}
                  onChange={(e) => setTask({ ...task, EstimatedHours: e.target.value })}
                />
              </Field>

              <Field label='Status'>
                <select
                  value={task.Status}
                  onChange={(e) => setTask({ ...task, Status: e.target.value })}>
                  <option value="">Select ...</option>
                  <option value='pending'>Pending</option>
                  <option value='completed'>Completed</option>
                </select>
              </Field>

              <Field label='Priority'>
                <select
                  value={task.Priority}
                  onChange={(e) => setTask({ ...task, Priority: e.target.value })}>
                  <option value="">Select ...</option>
                  <option value='low'>Low</option>
                  <option value='medium'>Medium</option>
                  <option value='high'>High</option>
                </select>
              </Field>

              <Field label='Assigned to'>
                <select
                  value={task.AssignedTo}
                  onChange={(e) => setTask({ ...task, AssignedTo: e.target.value })}>
                  <option value="">Select ...</option>
                </select>
              </Field>

              <button onClick={createTask}>
                {processing ? 'Creating task ...' : 'Create task'}
              </button>
            </div>
          </div>
        )
      }
    </div>
  )
}