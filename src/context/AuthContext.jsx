import { createContext, useContext, useState, useEffect } from "react";
import { loadAdmissionData } from "../data/dummyData";

const AuthContext = createContext(null);

const STORAGE_KEY = "meridian_auth_session";

export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => {
    const saved = window.sessionStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  });
  const [teacher, setTeacher] = useState(null);
  const [students, setStudents] = useState([]);

  useEffect(() => {
    if (session) {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    } else {
      window.sessionStorage.removeItem(STORAGE_KEY);
    }
  }, [session]);

  useEffect(() => {
    let ignore = false;

    async function loadData() {
      try {
        const data = await loadAdmissionData();
        if (!ignore) {
          setTeacher(data.teacher || null);
          setStudents(data.students || []);
        }
      } catch (error) {
        console.error("Failed to load admission data", error);
      }
    }

    loadData();
    return () => {
      ignore = true;
    };
  }, []);

  function loginStudent(username, password) {
    const match = students.find(
      (s) => s.username === username.trim() && s.password === password,
    );
    if (!match) return { ok: false, error: "Incorrect username or password." };
    setSession({
      role: "student",
      id: match.id,
      username: match.username,
      fullName: match.fullName,
    });
    return { ok: true };
  }

  function loginTeacher(username, password) {
    if (!teacher) {
      return { ok: false, error: "Admission data is unavailable." };
    }

    if (username.trim() !== teacher.username || password !== teacher.password) {
      return { ok: false, error: "Incorrect username or password." };
    }

    setSession({
      role: "teacher",
      username: teacher.username,
      fullName: teacher.name,
    });
    return { ok: true };
  }

  function logout() {
    setSession(null);
  }

  return (
    <AuthContext.Provider
      value={{ session, loginStudent, loginTeacher, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
