
import { useState } from 'react'
import './App.css'

function App() {
  const [activePage, setActivePage] = useState('overview')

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
      { id: Date.now(), title: newTask, status: 'Pending' },
    ])

    setNewTask('')
  }

  const completedTasks = tasks.filter(
    task => task.status === 'Completed'
  ).length

  const pipelineStages = [
    'Checkout',
    'Install Dependencies',
    'Build React App',
    'Archive Build',
    'Verify Docker',
    'Docker Build',
    'Docker Hub Push',
  ]

  const builds = [
    { id: 53, status: 'Success', duration: '3 min 42 sec', date: 'Latest build' },
    { id: 52, status: 'Failed', duration: '3.6 sec', date: 'Previous build' },
    { id: 51, status: 'Success', duration: '3 min 28 sec', date: 'Earlier build' },
  ]

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2>TaskFlow<span>.</span></h2>
        <p className="sidebar-label">WORKSPACE</p>

        <nav>
          <button
            className={activePage === 'overview' ? 'nav-link active' : 'nav-link'}
            onClick={() => setActivePage('overview')}
          >
            ◈ Dashboard
          </button>

          <button
            className={activePage === 'tasks' ? 'nav-link active' : 'nav-link'}
            onClick={() => setActivePage('tasks')}
          >
            ✓ My Tasks
          </button>

          <button
            className={activePage === 'projects' ? 'nav-link active' : 'nav-link'}
            onClick={() => setActivePage('projects')}
          >
            ▣ Projects
          </button>

          <button className="nav-link" onClick={() => setActivePage('overview')}>
            ⚙ Settings
          </button>
        </nav>

        <div className="sidebar-footer">
          <span className="online-dot"></span>
          DevOps Workspace
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="eyebrow">DEVOPS WORKSPACE / {activePage.toUpperCase()}</p>
            <h1>{activePage === 'overview' ? 'Infrastructure Overview' : activePage === 'tasks' ? 'My Tasks' : 'Projects'}</h1>
            <p className="subtitle">Monitor your development and deployment workflow.</p>
          </div>

          <div className="user-profile">
            <span className="online-dot"></span>
            Jenkins CI/CD
          </div>
        </header>

        {activePage === 'overview' && (
          <>
            <section className="stats">
              <div className="stat-card">
                <p>Total Builds</p>
                <h2>53</h2>
                <span>Jenkins build history</span>
              </div>

              <div className="stat-card">
                <p>Last Build Status</p>
                <h2 className="success-text">Successful</h2>
                <span>Build #53</span>
              </div>

              <div className="stat-card">
                <p>Build Duration</p>
                <h2>3m 42s</h2>
                <span>Latest successful build</span>
              </div>

              <div className="stat-card">
                <p>Docker Image</p>
                <h2>27.5 MB</h2>
                <span>TaskFlow latest image</span>
              </div>
            </section>

            <section className="panel pipeline-panel">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">CONTINUOUS INTEGRATION</p>
                  <h2>CI/CD Pipeline</h2>
                </div>
                <span className="status success">● Successful</span>
              </div>

              <div className="pipeline-info">
                <span>Jenkins Job: TaskFlow-React-CI-CD</span>
                <span>Build #53</span>
              </div>

              <div className="pipeline-stages">
                {pipelineStages.map((stage, index) => (
                  <div className="pipeline-stage" key={stage}>
                    <div className="stage-check">✓</div>
                    <span>{stage}</span>
                    {index !== pipelineStages.length - 1 && (
                      <div className="stage-connector"></div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            <section className="panel docker-panel">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">CONTAINER REGISTRY</p>
                  <h2>Docker Image</h2>
                </div>
                <span className="status success">● Pushed</span>
              </div>

              <div className="docker-details">
                <div>
                  <p>Repository</p>
                  <strong>karthick61201/taskflow-app</strong>
                </div>
                <div>
                  <p>Image Tag</p>
                  <strong>latest</strong>
                </div>
                <div>
                  <p>Image Size</p>
                  <strong>27.5 MB</strong>
                </div>
                <div>
                  <p>Registry</p>
                  <strong>Docker Hub</strong>
                </div>
              </div>
            </section>

            <section className="panel">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">EXECUTION HISTORY</p>
                  <h2>Recent Builds</h2>
                </div>
              </div>

              <div className="build-list">
                {builds.map(build => (
                  <div className="build-row" key={build.id}>
                    <strong>#{build.id}</strong>
                    <span className={`status ${build.status.toLowerCase()}`}>
                      ● {build.status}
                    </span>
                    <span>{build.duration}</span>
                    <span>{build.date}</span>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {activePage === 'tasks' && (
          <section className="panel task-section">
            <div className="section-heading">
              <h2>My Tasks</h2>
            </div>

            <section className="stats">
              <div className="stat-card">
                <p>Total Tasks</p>
                <h2>{tasks.length}</h2>
              </div>
              <div className="stat-card">
                <p>Completed</p>
                <h2>{completedTasks}</h2>
              </div>
              <div className="stat-card">
                <p>Remaining</p>
                <h2>{tasks.length - completedTasks}</h2>
              </div>
            </section>

            <div className="task-input">
              <input
                type="text"
                placeholder="Enter a new task..."
                value={newTask}
                onChange={event => setNewTask(event.target.value)}
              />
              <button onClick={addTask}>Add Task</button>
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
        )}

        {activePage === 'projects' && (
          <section className="panel">
            <p className="eyebrow">YOUR WORKSPACE</p>
            <h2>Projects</h2>
            <div className="project-card">
              <h3>TaskFlow React CI/CD</h3>
              <p>React application automated using Jenkins, Docker and Docker Hub.</p>
              <span className="status success">● Active</span>
            </div>
          </section>
        )}
      </main>
    </div>
  )
}

export default App
