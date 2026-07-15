import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <main className="hero">
      <div className="hero-copy">
        <span className="eyebrow">Admissions Cycle · 2026–27</span>
        <h1>
          One form.
          <br />
          One ledger.
          <br />
          <em>No lost paperwork.</em>
        </h1>
        <p>
          Meridian College's admissions portal keeps every applicant's form, status, and
          documents in a single record — issued the moment a seat is provisioned, and readable
          by the admissions office in real time.
        </p>
        <div className="hero-actions">
          <Link to="/student/login" className="btn-primary">Student Login</Link>
          <Link to="/teacher/login" className="btn-secondary">Teacher / Officer Login</Link>
        </div>
      </div>

      <div className="hero-ticket" aria-hidden="true">
        <div className="ticket">
          <div className="ticket-row">
            <span className="ticket-label">Applicant</span>
            <span className="ticket-value">Sneha Kapoor</span>
          </div>
          <div className="ticket-row">
            <span className="ticket-label">ID</span>
            <span className="ticket-value mono">STU1002</span>
          </div>
          <div className="ticket-row">
            <span className="ticket-label">Course</span>
            <span className="ticket-value">B.Tech Computer Science</span>
          </div>
          <div className="ticket-perforation" />
          <div className="ticket-row status-row">
            <span className="ticket-label">Status</span>
            <span className="status-pill approved">Approved</span>
          </div>
        </div>
      </div>
    </main>
  )
}
