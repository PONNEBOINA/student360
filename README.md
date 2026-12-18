# MRU – Student 360° Dashboard

A clean, minimal, and responsive Student Performance Portal built with **React**, **Vite**, **Tailwind CSS**, **Recharts**, and **Lucide React** for university management to view individual student performance and present formal reports to parents.

> Note: This is a working demonstration using deterministic simulated data. The data-access layer (`src/services/`) is separated from UI components to simplify future MongoDB or Google Sheets integration.

## Features

- **Dashboard Home**: Dual-ID search bar (`Student ID` or `MRU ID`), three focused summary cards (Overall Attendance %, Academic Performance %, Events Participated), and horizontal student profile summary.
- **Student Search & Switching**: Search by Student ID (e.g. `STU2026001`) or MRU ID (e.g. `MRU2026001`) with Enter-key support, clear action, no-results feedback, and a 6-student directory.
- **Attendance Overview**: Monthly average attendance bar chart (click any bar to filter), weekly average breakdown table with progress bars, and day-wise Present / Partial / Absent table with period-level chips (`P1–P5`).
- **Examination Results**: Clean marks table (`Minor 1`, `Minor 2`, `Lab Internal`, `Lab External`, `Semester Examination`, `Total`), overall academic percentage summary, semester filter, and subject-wise comparison chart.
- **Events & Activities**: Co-curricular participation table (`BRAVE`, `AI Workshop`, `Hackathon`, `Coding Competition`, etc.) with total participation count.
- **Parent View (Printable Report)**: Hides sidebar and admin controls, displays a formal university report layout with subject-wise attendance, examination marks, event participation, signature block, and `window.print()` PDF export.

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Sample Student IDs

| Student ID | MRU ID | Name |
| --- | --- | --- |
| `STU2026001` | `MRU2026001` | Aarav Sharma |
| `STU2026002` | `MRU2026002` | Priya Nair |
| `STU2026003` | `MRU2026003` | Rohan Deshmukh |
| `STU2026004` | `MRU2026004` | Ananya Reddy |
| `STU2026005` | `MRU2026005` | Kabir Malhotra |
| `STU2026006` | `MRU2026006` | Meera Iyer |

## Project Structure

```text
src/
  components/    Sidebar, Header, StudentSearch, StudentProfile, AttendanceSummary,
                 SubjectAttendance, ExaminationTable, EventsTable
  pages/         Dashboard, StudentDetails
  data/          students, timetable, attendance, examinations, events
  services/      studentService, attendanceService
  utils/         calculations
  App.jsx
  main.jsx
  index.css
```
