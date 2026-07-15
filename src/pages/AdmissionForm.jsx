import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useApplications } from "../context/ApplicationsContext";
import { loadAdmissionData } from "../data/dummyData";

const emptyForm = {
  fullName: "",
  email: "",
  phone: "",
  dob: "",
  course: "",
  percentage: "",
  address: "",
};

export default function AdmissionForm() {
  const { session } = useAuth();
  const { applications, submitApplication } = useApplications();
  const navigate = useNavigate();

  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState(() => ({
    ...emptyForm,
    fullName: session?.fullName || "",
  }));
  const [saved, setSaved] = useState(false);

  const existing = applications?.[session?.id];

  useEffect(() => {
    let ignore = false;

    async function loadCourses() {
      try {
        const data = await loadAdmissionData();
        if (!ignore) {
          setCourses(data.courses || []);
          setForm((current) => ({
            ...current,
            course: current.course || data.courses?.[0] || "",
          }));
        }
      } catch (error) {
        console.error("Unable to load courses", error);
      }
    }

    loadCourses();
    return () => {
      ignore = true;
    };
  }, []);

  useEffect(() => {
    if (existing) {
      setForm((current) => ({
        ...current,
        ...existing,
        fullName:
          existing.fullName || current.fullName || session?.fullName || "",
      }));
    } else if (session?.fullName) {
      setForm((current) => ({ ...current, fullName: session.fullName }));
    }
  }, [existing, session?.fullName]);

  function handleChange(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    submitApplication(session.id, form);
    setSaved(true);
    setTimeout(() => navigate("/student/status"), 900);
  }

  return (
    <main className="page">
      <div className="page-head">
        <h1>Admission Form</h1>
        <p>Fill in the details below to apply for admission.</p>
      </div>

      <form className="form-card" onSubmit={handleSubmit}>
        <div className="form-grid">
          <label>
            Full name
            <input
              value={form.fullName}
              onChange={handleChange("fullName")}
              required
            />
          </label>
          <label>
            Email address
            <input
              type="email"
              value={form.email}
              onChange={handleChange("email")}
              required
            />
          </label>
          <label>
            Phone number
            <input
              type="tel"
              value={form.phone}
              onChange={handleChange("phone")}
              pattern="[0-9]{10}"
              title="10-digit phone number"
              required
            />
          </label>
          <label>
            Date of birth
            <input
              type="date"
              value={form.dob}
              onChange={handleChange("dob")}
              required
            />
          </label>
          <label>
            Course applying for
            <select value={form.course} onChange={handleChange("course")}>
              {courses.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <label>
            Class XII percentage
            <input
              value={form.percentage}
              onChange={handleChange("percentage")}
              placeholder="e.g. 91.2"
              required
            />
          </label>
          <label className="span-2">
            Mailing address
            <textarea
              value={form.address}
              onChange={handleChange("address")}
              rows={3}
              required
            />
          </label>
        </div>

        <div className="form-footer">
          <span className="save-note">
            {saved ? "Saved — redirecting to your status…" : ""}
          </span>
          <button type="submit" className="btn-primary">
            {existing ? "Update application" : "Submit application"}
          </button>
        </div>
      </form>
    </main>
  );
}
