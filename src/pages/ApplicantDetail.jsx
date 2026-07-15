import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useApplications } from "../context/ApplicationsContext";
import { loadAdmissionData } from "../data/dummyData";

export default function ApplicantDetail() {
  const { studentId } = useParams();
  const navigate = useNavigate();
  const { applications, updateStatus } = useApplications();

  const [students, setStudents] = useState([]);

  useEffect(() => {
    let ignore = false;

    async function loadData() {
      try {
        const data = await loadAdmissionData();
        if (!ignore) {
          setStudents(data.students || []);
        }
      } catch (error) {
        console.error("Unable to load applicant data", error);
      }
    }

    loadData();
    return () => {
      ignore = true;
    };
  }, []);

  const student = students.find((s) => s.id === studentId);
  const record = applications[studentId];

  if (!student) {
    return (
      <main className="page">
        <h1>Applicant not found</h1>
        <Link to="/teacher/dashboard" className="back-link">
          ← Back to dashboard
        </Link>
      </main>
    );
  }

  return (
    <main className="page">
      <button className="back-link as-button" onClick={() => navigate(-1)}>
        ← Back to dashboard
      </button>

      <div className="page-head">
        <span className="eyebrow">Application ID · {student.id}</span>
        <h1>{record?.fullName || student.fullName}</h1>
        <p>
          Login username: <span className="mono">{student.username}</span>
        </p>
      </div>

      {!record ? (
        <p className="status-note">
          This applicant hasn't submitted the admission form yet.
        </p>
      ) : (
        <>
          <div className="detail-grid">
            <Field label="Email" value={record.email} />
            <Field label="Phone" value={record.phone} />
            <Field label="Date of birth" value={record.dob} />
            <Field label="Course" value={record.course} />
            <Field label="Class XII %" value={record.percentage} />
            <Field label="Submitted on" value={record.submittedOn} />
            <Field label="Address" value={record.address} span />
          </div>

          <div className="decision-row">
            <span className="ticket-label">Current status</span>
            <span className={`status-pill ${record.status.toLowerCase()}`}>
              {record.status}
            </span>
          </div>

          <div className="decision-actions">
            <button
              className="btn-approve"
              onClick={() => updateStatus(studentId, "Approved")}
            >
              Approve
            </button>
            <button
              className="btn-pending"
              onClick={() => updateStatus(studentId, "Pending")}
            >
              Mark Pending
            </button>
            <button
              className="btn-reject"
              onClick={() => updateStatus(studentId, "Rejected")}
            >
              Reject
            </button>
          </div>
        </>
      )}
    </main>
  );
}

function Field({ label, value, span }) {
  return (
    <div className={`field ${span ? "span-2" : ""}`}>
      <span className="ticket-label">{label}</span>
      <span className="ticket-value">{value}</span>
    </div>
  );
}
