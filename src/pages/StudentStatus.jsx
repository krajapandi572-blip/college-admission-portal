import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useApplications } from '../context/ApplicationsContext'

const STATUS_COPY = {
  Pending: 'Your application is in review. Decisions are typically issued within 10 working days.',
  Approved: 'Congratulations — a seat has been provisioned for you. Check your email for next steps.',
  Rejected: 'This application was not successful this cycle. You may appeal within 15 days.',
}

export default function StudentStatus() {
  const { session } = useAuth()
  const { applications } = useApplications()
  const record = applications[session.id]

  if (!record) {
    return (
      <main className="page">
        <div className="page-head">
          <span className="eyebrow">Application ID · {session.id}</span>
          <h1>No application on file yet</h1>
          <p>You haven't submitted the admission form. It only takes a couple of minutes.</p>
        </div>
        <Link to="/student/form" className="btn-primary">Fill admission form</Link>
      </main>
    )
  }

  return (
    <main className="page">
      <div className="page-head">
        <span className="eyebrow">Application ID · {session.id}</span>
        <h1>Your admission status</h1>
      </div>

      <div className="ticket ticket-large">
        <div className="ticket-row">
          <span className="ticket-label">Applicant</span>
          <span className="ticket-value">{record.fullName}</span>
        </div>
        <div className="ticket-row">
          <span className="ticket-label">Course</span>
          <span className="ticket-value">{record.course}</span>
        </div>
        <div className="ticket-row">
          <span className="ticket-label">Class XII %</span>
          <span className="ticket-value">{record.percentage}</span>
        </div>
        <div className="ticket-row">
          <span className="ticket-label">Submitted on</span>
          <span className="ticket-value mono">{record.submittedOn}</span>
        </div>
        <div className="ticket-perforation" />
        <div className="ticket-row status-row">
          <span className="ticket-label">Status</span>
          <span className={`status-pill ${record.status.toLowerCase()}`}>{record.status}</span>
        </div>
      </div>

      <p className="status-note">{STATUS_COPY[record.status]}</p>

      <Link to="/student/form" className="back-link">Edit my application →</Link>
    </main>
  )
}
