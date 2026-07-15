import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApplications } from "../context/ApplicationsContext";
import { loadAdmissionData } from "../data/dummyData";

export default function TeacherDashboard() {
  const { applications } = useApplications();
  const navigate = useNavigate();

  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [courseFilter, setCourseFilter] = useState("All");

  useEffect(() => {
    let ignore = false;

    async function loadData() {
      try {
        const data = await loadAdmissionData();
        if (!ignore) {
          setStudents(data.students || []);
          setCourses(data.courses || []);
        }
      } catch (error) {
        console.error("Unable to load teacher dashboard data", error);
      }
    }

    loadData();
    return () => {
      ignore = true;
    };
  }, []);

  const rows = useMemo(() => {
    return students.map((s) => {
      const record = applications[s.id];
      return {
        id: s.id,
        username: s.username,
        fullName: record?.fullName || s.fullName,
        course: record?.course || "—",
        status: record?.status || "Not submitted",
        submittedOn: record?.submittedOn || "—",
        hasApplication: Boolean(record),
      };
    });
  }, [students, applications]);

  const filtered = useMemo(() => {
    return rows.filter((r) => {
      const matchesQuery =
        query.trim() === "" ||
        r.fullName.toLowerCase().includes(query.toLowerCase()) ||
        r.id.toLowerCase().includes(query.toLowerCase()) ||
        r.username.toLowerCase().includes(query.toLowerCase());
      const matchesStatus = statusFilter === "All" || r.status === statusFilter;
      const matchesCourse = courseFilter === "All" || r.course === courseFilter;
      return matchesQuery && matchesStatus && matchesCourse;
    });
  }, [rows, query, statusFilter, courseFilter]);

  const counts = useMemo(() => {
    const c = { Approved: 0, Pending: 0, Rejected: 0, "Not submitted": 0 };
    rows.forEach((r) => {
      c[r.status] = (c[r.status] || 0) + 1;
    });
    return c;
  }, [rows]);

  return (
    <main className="page">
      <div className="page-head">
        <span className="eyebrow">Admissions Office</span>
        <h1>Applicant Dashboard</h1>
        <p>
          {rows.length} students provisioned · {filtered.length} shown
        </p>
      </div>

      <div className="stat-strip">
        <div className="stat">
          <strong>{counts.Approved || 0}</strong>
          <span>Approved</span>
        </div>
        <div className="stat">
          <strong>{counts.Pending || 0}</strong>
          <span>Pending</span>
        </div>
        <div className="stat">
          <strong>{counts.Rejected || 0}</strong>
          <span>Rejected</span>
        </div>
        <div className="stat">
          <strong>{counts["Not submitted"] || 0}</strong>
          <span>Not submitted</span>
        </div>
      </div>

      <div className="toolbar">
        <input
          className="search-input"
          placeholder="Search by username or application ID…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All statuses</option>
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
          <option value="Not submitted">Not submitted</option>
        </select>
        <select
          value={courseFilter}
          onChange={(e) => setCourseFilter(e.target.value)}
        >
          <option value="All">All courses</option>
          {courses.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Application ID</th>
              <th>Name</th>
              <th>Course</th>
              <th>Submitted</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r) => (
              <tr
                key={r.id}
                onClick={() => navigate(`/teacher/applicant/${r.id}`)}
                className="row-link"
              >
                <td className="mono">{r.id}</td>
                <td>{r.fullName}</td>
                <td>{r.course}</td>
                <td className="mono">{r.submittedOn}</td>
                <td>
                  <span
                    className={`status-pill small ${r.status.replace(" ", "-").toLowerCase()}`}
                  >
                    {r.status}
                  </span>
                </td>
                <td className="view-cell">View →</td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="empty-row">
                  No applicants match this search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}
