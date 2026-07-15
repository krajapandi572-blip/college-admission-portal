# Meridian College — Admissions Portal

A React app (Vite + React Router) with separate student and teacher logins,
an admission form, a status "ticket" view, and a teacher dashboard with
search, filter, and per-applicant navigation.

## Run it

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## Project structure

```
src/
  data/dummyData.js        Dummy student/teacher credentials + seed applications
  context/AuthContext.jsx          Login state (useContext + hooks)
  context/ApplicationsContext.jsx  Stores submitted admission forms
  components/Navbar.jsx            Top nav, role-aware
  components/ProtectedRoute.jsx    Route guard (useLocation/Navigate hooks)
  pages/Home.jsx
  pages/StudentLogin.jsx
  pages/TeacherLogin.jsx
  pages/AdmissionForm.jsx          Student fills this in
  pages/StudentStatus.jsx          Student views decision
  pages/TeacherDashboard.jsx       Search + filter + table (useMemo, useState)
  pages/ApplicantDetail.jsx        useParams — teacher reviews one student
  App.jsx                          <BrowserRouter> + all <Route>s
```

## Dummy logins

**Students** (username / password) — from `src/data/dummyData.js`:

| Username          | Password   |
|-------------------|------------|
| arjun.mehta       | pass1001   |
| sneha.kapoor      | pass1002   |
| rohan.verma       | pass1003   |
| priya.nair        | pass1004   |
| kabir.singh       | pass1005   |
| ananya.iyer       | pass1006   |
| vivaan.rao        | pass1007   |
| diya.chatterjee   | pass1008   |
| aditya.pillai     | pass1009   |
| meera.joshi       | pass1010   |

Three of them (Sneha, Priya, Vivaan) already have a submitted application
so the teacher dashboard has data to browse immediately.

**Teacher / Admissions officer:**

- Username: `admin.rao`
- Password: `teach@2026`

## Notes

- Data is kept in `sessionStorage` (login) and `localStorage` (applications)
  purely so refreshing the page doesn't lose your work — swap these for real
  API calls to a backend when you're ready to go beyond dummy data.
- Routing uses React Router's hooks throughout: `useNavigate`, `useLocation`,
  `useParams`, and the `<Navigate>` component for redirects.
