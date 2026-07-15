const DATA_SOURCE_URL =
  import.meta.env.VITE_ADMISSION_DATA_URL || "/admission-data.json";

let cachedData = null;
let pendingPromise = null;

export function getDataSourceUrl() {
  return DATA_SOURCE_URL;
}

export async function loadAdmissionData() {
  if (cachedData) return cachedData;

  if (!pendingPromise) {
    pendingPromise = fetch(DATA_SOURCE_URL)
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(
            `Unable to load admission data from ${DATA_SOURCE_URL}`,
          );
        }

        const payload = await response.json();
        cachedData = payload;
        return payload;
      })
      .catch((error) => {
        pendingPromise = null;
        throw error;
      });
  }

  return pendingPromise;
}

export async function getTeacher() {
  const { teacher } = await loadAdmissionData();
  return teacher || null;
}

export async function getStudents() {
  const { students } = await loadAdmissionData();
  return students || [];
}

export async function getCourses() {
  const { courses } = await loadAdmissionData();
  return courses || [];
}

export async function getSeedApplications() {
  const { seedApplications } = await loadAdmissionData();
  return seedApplications || {};
}
