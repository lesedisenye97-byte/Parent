import '../index.css'

function StudentDashboard() {
  return (
    <div className="app-container">
      <aside className="sidebar">
        <div>
          <h2>EDUTECH PLATFORM</h2>
          <span>Student Portal</span>
        </div>

        <nav className="sidebar-nav">
          <ul>
            <li><a href="/marks.html">Marks</a></li>
            <li><a href="/attendance.html">Attendance</a></li>
            <li><a href="/classes.html">Classes</a></li>
            <li><a href="/behaviour.html">Behaviour</a></li>
          </ul>
        </nav>

        <div className="sidebar-footer">
          <ul>
            <li><a href="/profile.html">Profile</a></li>
            <li><a href="/">Logout</a></li>
          </ul>
        </div>
      </aside>

      <main className="main-content">
        <header className="header">
          <h1>Student Dashboard</h1>
          <p>Welcome back!</p>
        </header>
      </main>
    </div>
  )
}

export default StudentDashboard