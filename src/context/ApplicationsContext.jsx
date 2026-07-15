import { createContext, useContext, useState, useEffect } from "react";
import { loadAdmissionData } from "../data/dummyData";

const ApplicationsContext = createContext(null);
const STORAGE_KEY = "meridian_applications";

export function ApplicationsProvider({ children }) {
  const [applications, setApplications] = useState(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    if (Object.keys(applications).length) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
    } else {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }, [applications]);

  useEffect(() => {
    let ignore = false;

    async function loadData() {
      try {
        const data = await loadAdmissionData();
        if (!ignore) {
          const saved = window.localStorage.getItem(STORAGE_KEY);
          if (!saved && data.seedApplications) {
            setApplications(data.seedApplications);
          }
        }
      } catch (error) {
        console.error("Failed to load application seed data", error);
      }
    }

    loadData();
    return () => {
      ignore = true;
    };
  }, []);

  function submitApplication(studentId, formData) {
    setApplications((prev) => ({
      ...prev,
      [studentId]: {
        ...formData,
        status: "Pending",
        submittedOn: new Date().toISOString().slice(0, 10),
      },
    }));
  }

  function updateStatus(studentId, status) {
    setApplications((prev) => ({
      ...prev,
      [studentId]: { ...prev[studentId], status },
    }));
  }

  return (
    <ApplicationsContext.Provider
      value={{ applications, submitApplication, updateStatus }}
    >
      {children}
    </ApplicationsContext.Provider>
  );
}

export function useApplications() {
  const ctx = useContext(ApplicationsContext);
  if (!ctx)
    throw new Error("useApplications must be used within ApplicationsProvider");
  return ctx;
}
