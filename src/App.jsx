import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { ApplicationsProvider } from './context/ApplicationsContext'
import ProtectedRoute from './components/ProtectedRoute'
import Navbar from './components/Navbar'

import Home from './pages/Home'
import StudentLogin from './pages/StudentLogin'
import TeacherLogin from './pages/TeacherLogin'
import AdmissionForm from './pages/AdmissionForm'
import StudentStatus from './pages/StudentStatus'
import TeacherDashboard from './pages/TeacherDashboard'
import ApplicantDetail from './pages/ApplicantDetail'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <AuthProvider>
      <ApplicationsProvider>
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />

            <Route path="/student/login" element={<StudentLogin />} />
            <Route path="/teacher/login" element={<TeacherLogin />} />

            <Route
              path="/student/form"
              element={
                <ProtectedRoute role="student">
                  <AdmissionForm />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/status"
              element={
                <ProtectedRoute role="student">
                  <StudentStatus />
                </ProtectedRoute>
              }
            />

            <Route
              path="/teacher/dashboard"
              element={
                <ProtectedRoute role="teacher">
                  <TeacherDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/teacher/applicant/:studentId"
              element={
                <ProtectedRoute role="teacher">
                  <ApplicantDetail />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </ApplicationsProvider>
    </AuthProvider>
  )
}
