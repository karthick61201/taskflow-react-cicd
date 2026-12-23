
import { useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Configure AWS EC2', status: 'Completed' },
    { id: 2, title: 'Create Jenkins Pipeline', status: 'In Progress' },
    { id: 3, title: 'Deploy React Application', status: 'Pending' },
    { id: 4, title: 'Configure Docker Container', status: 'Pending' },
  ])

  const [newTask, setNewTask] = useState('')

  const addTask = () => {
    if (!newTask.trim()) return

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        title: newTask,
        status: 'Pending',
      },
    ])

    setNewTask('')
  }

  const completedTasks = tasks.filter(
    task => task.status === 'Completed'
  ).length

  return (
    <div className="dashboard">

      <aside className="sidebar">
        <h2>TaskFlow</h2>

        <nav>
          <a href="#overview">Dashboard</a>
          <a href="#tasks">My Tasks</a>
          <a href="#projects">Projects</a>
          <a href="#settings">Settings</a>
        </nav>
      </aside>

      <main className="main-content">

        <header>
          <h1>Task Management Dashboard</h1>
          <p>Welcome back! Here is your project overview.</p>
        </header>

        <section className="stats">

          <div className="stat-card">
            <h3>Total Tasks</h3>
            <h2>{tasks.length}</h2>
          </div>

          <div className="stat-card">
            <h3>Completed</h3>
            <h2>{completedTasks}</h2>
          </div>

          <div className="stat-card">
            <h3>Pending</h3>
            <h2>{tasks.length - completedTasks}</h2>
          </div>

        </section>

        <section className="task-section" id="tasks">

          <h2>My Tasks</h2>

          <div className="task-input">
            <input
              type="text"
              placeholder="Enter a new task..."
              value={newTask}
              onChange={event => setNewTask(event.target.value)}
            />

            <button onClick={addTask}>
              Add Task
            </button>
          </div>

          <div className="task-list">

            {tasks.map(task => (
              <div className="task-card" key={task.id}>

                <span>{task.title}</span>

                <span className={`status ${task.status.toLowerCase().replace(' ', '-')}`}>
                  {task.status}
                </span>

              </div>
            ))}

          </div>

        </section>

      </main>
    </div>
  )
}

export default App
