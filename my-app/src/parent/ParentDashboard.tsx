import '../index.css'

function ParentDashboard() {
  return (
    <div className="app-container">
      <aside className="sidebar">
        <div>
          <h2>EDUTECH PLATFORM</h2>
          <span>Parent Portal</span>
        </div>

        <nav className="sidebar-nav">
          <ul>
            <li>
              <a href="/learners.html">Learners</a>
            </li>

            <li>
              <a href="/marks.html">Marks</a>
            </li>

            <li>
              <a href="/attendance.html">Attendance</a>
            </li>

            <li>
              <a href="/behaviour.html">Behaviour</a>
            </li>

            <li>
              <a href="/contact.html">Contact Us</a>
            </li>
          </ul>
        </nav>

        <div className="sidebar-footer">
          <ul>
            <li>
              <a href="/profile.html">Profile</a>
            </li>

            <li>
              <a href="/">Logout</a>
            </li>
          </ul>
        </div>
      </aside>

      <main className="main-content">
        <header className="header">
          <h1>Parent Dashboard</h1>
          <p>Welcome to the Parent Portal.</p>
        </header>

        <section className="attendance-section">
          <h2>Parent Services</h2>
          <p>
            Access learner information, attendance records,
            academic marks and behaviour reports.
          </p>

          <button
            className="btn-primary"
            onClick={() =>
              (window.location.href = '/learners.html')
            }
          >
            View Learners
          </button>
        </section>

        <div className="table-container">
          <h3>Quick Access</h3>

          <button
            className="btn-primary"
            onClick={() =>
              (window.location.href = '/marks.html')
            }
          >
            Marks
          </button>

          <button
            className="btn-primary"
            onClick={() =>
              (window.location.href = '/attendance.html')
            }
          >
            Attendance
          </button>

          <button
            className="btn-primary"
            onClick={() =>
              (window.location.href = '/behaviour.html')
            }
          >
            Behaviour
          </button>

          <button
            className="btn-primary"
            onClick={() =>
              (window.location.href = '/contact.html')
            }
          >
            Contact School
          </button>
        </div>
      </main>
    </div>
  )
}

export default ParentDashboard