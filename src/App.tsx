import {
  LayoutDashboard,
  BookOpen,
  CalendarDays,
  ClipboardList,
  GraduationCap,
  Bell,
  Search,
  ChevronDown,
  Clock,
  TrendingUp,
  ArrowUpRight,
  Menu,
  X,
  Sun,
  Moon,
} from 'lucide-react'
import { useState, useEffect } from 'react'
import { useDarkMode } from './hooks/useDarkMode'
import './App.css'

const courses = [
  {
    name: 'Computer Science',
    code: 'CS101',
    teacher: 'Dr. Sharma',
    progress: 78,
    color: 'blue',
  },
  {
    name: 'Mathematics',
    code: 'MA102',
    teacher: 'Prof. Rao',
    progress: 65,
    color: 'purple',
  },
  {
    name: 'Engineering Physics',
    code: 'PH103',
    teacher: 'Dr. Kumar',
    progress: 85,
    color: 'green',
  },
]

const classes = [
  { name: 'Mathematics', time: '09:00 AM', room: 'Room 204' },
  { name: 'Computer Science', time: '11:00 AM', room: 'Lab 02' },
  { name: 'Engineering Physics', time: '02:00 PM', room: 'Room 108' },
]

const assignments = [
  { name: 'Python Programming', course: 'Computer Science', due: 'Tomorrow' },
  { name: 'Differential Equations', course: 'Mathematics', due: 'In 3 days' },
  { name: 'Lab Record', course: 'Engineering Physics', due: 'In 5 days' },
]

const navigation = [
  { name: 'Overview', icon: LayoutDashboard },
  { name: 'My Courses', icon: BookOpen },
  { name: 'Schedule', icon: CalendarDays },
  { name: 'Assignments', icon: ClipboardList },
]

function App() {
  const [activePage, setActivePage] = useState('Overview')
  const [search, setSearch] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)

  const { isDarkMode, toggle: toggleDarkMode } = useDarkMode()

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark')
    } else {
      document.body.classList.remove('dark')
    }
  }, [isDarkMode])

  const matches = (value: string) =>
    value.toLowerCase().includes(search.toLowerCase())

  return (
    <div className={`app ${isDarkMode ? 'dark' : ''}`}>
      <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
        <div className="brand">
          <div className="brand-icon">
            <GraduationCap size={26} />
          </div>
          <div>
            <strong>CampusHub</strong>
            <span>Student Portal</span>
          </div>
        </div>

        <div className="nav-label">WORKSPACE</div>

        <nav>
          {navigation.map(({ name, icon: Icon }) => (
            <button
              key={name}
              className={`nav-item ${activePage === name ? 'active' : ''}`}
              onClick={() => {
                setActivePage(name)
                setMobileOpen(false)
              }}
            >
              <Icon size={20} />
              {name}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="semester-card">
            <GraduationCap size={22} />
            <strong>Academic Year</strong>
            <span>2026 – 2027</span>
            <small>Semester 1</small>
          </div>
          <span className="copyright">© 2026 CampusHub</span>
        </div>
      </aside>

      {mobileOpen && (
        <div
          className="overlay"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <div className="workspace">
        <header className="header">
          <button
            className="icon-button mobile-menu"
            aria-label="Toggle navigation"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <div className="breadcrumb">
            Student Portal / <strong>{activePage}</strong>
          </div>

          <div className="header-actions">
            <button
              className="icon-button theme-toggle-button"
              aria-label="Toggle dark mode"
              onClick={toggleDarkMode}
              title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <div className="search-box">
              <Search size={18} />
              <input
                placeholder="Search courses..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="notification-wrapper">
              <button
                className="icon-button notification-button"
                aria-label="Notifications"
                onClick={() => setNotificationsOpen(!notificationsOpen)}
              >
                <Bell size={21} />
                <span className="notification-dot" />
              </button>

              {notificationsOpen && (
                <div className="notification-panel">
                  <strong>Notifications</strong>
                  <p>Your Python assignment is due tomorrow.</p>
                </div>
              )}
            </div>

            <div className="profile">
              <div className="avatar">AS</div>
              <div className="profile-info">
                <strong>Alex Sharma</strong>
                <span>Student</span>
              </div>
              <ChevronDown size={16} />
            </div>
          </div>
        </header>

        <main className="main-content">
          {activePage === 'Overview' && (
            <>
              <section className="welcome">
                <div>
                  <span className="eyebrow">YOUR LEARNING SPACE</span>
                  <h1>Welcome back, Alex!</h1>
                  <p>Here's what's happening with your academics today.</p>
                </div>
                <GraduationCap className="welcome-icon" size={110} />
              </section>

              <section className="stats-grid">
                {[
                  {
                    label: 'Attendance',
                    value: '92%',
                    icon: TrendingUp,
                    detail: 'Above required attendance',
                    color: 'green',
                  },
                  {
                    label: 'Enrolled Courses',
                    value: '6',
                    icon: BookOpen,
                    detail: 'Current semester',
                    color: 'blue',
                  },
                  {
                    label: 'Pending Assignments',
                    value: '3',
                    icon: ClipboardList,
                    detail: '1 due tomorrow',
                    color: 'orange',
                  },
                  {
                    label: 'Current GPA',
                    value: '8.7',
                    icon: GraduationCap,
                    detail: 'Out of 10.0',
                    color: 'purple',
                  },
                ].map(({ label, value, icon: Icon, detail, color }) => (
                  <article className="stat-card" key={label}>
                    <div className={`stat-icon ${color}`}>
                      <Icon size={22} />
                    </div>
                    <span>{label}</span>
                    <h2>{value}</h2>
                    <small>{detail}</small>
                  </article>
                ))}
              </section>
            </>
          )}

          {(activePage === 'Overview' || activePage === 'My Courses') && (
            <section className="section">
              <div className="section-heading">
                <h2>My Courses</h2>
                {activePage === 'Overview' && (
                  <button className="view-all-btn" onClick={() => setActivePage('My Courses')}>
                    View all <ArrowUpRight size={16} />
                  </button>
                )}
              </div>

              <div className="course-grid">
                {courses.filter((course) => matches(course.name)).map((course) => (
                  <article className="course-card" key={course.code}>
                    <div className={`course-icon ${course.color}`}>
                      <BookOpen size={25} />
                    </div>
                    <span className="course-code">{course.code}</span>
                    <h3>{course.name}</h3>
                    <p>{course.teacher}</p>
                    <div className="progress-label">
                      <span>Course progress</span>
                      <strong>{course.progress}%</strong>
                    </div>
                    <div className="progress-track">
                      <div
                        className={`progress-fill ${course.color}`}
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          <div className="bottom-grid">
            {(activePage === 'Overview' || activePage === 'Schedule') && (
              <section className="panel">
                <div className="section-heading">
                  <h2>Today's Schedule</h2>
                  <CalendarDays size={20} />
                </div>
                {classes.map((item) => (
                  <div className="list-row" key={item.name}>
                    <div className="list-icon blue">
                      <Clock size={20} />
                    </div>
                    <div className="list-details">
                      <strong>{item.name}</strong>
                      <span>{item.room}</span>
                    </div>
                    <span className="list-time">{item.time}</span>
                  </div>
                ))}
              </section>
            )}

            {(activePage === 'Overview' || activePage === 'Assignments') && (
              <section className="panel">
                <div className="section-heading">
                  <h2>Upcoming Assignments</h2>
                  <ClipboardList size={20} />
                </div>
                {assignments.map((item) => (
                  <div className="list-row" key={item.name}>
                    <div className="list-icon purple">
                      <ClipboardList size={20} />
                    </div>
                    <div className="list-details">
                      <strong>{item.name}</strong>
                      <span>{item.course}</span>
                    </div>
                    <span className="due-label">{item.due}</span>
                  </div>
                ))}
              </section>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}

export default App
