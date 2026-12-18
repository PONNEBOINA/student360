import { useMemo, useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Dashboard from './pages/Dashboard'
import StudentDetails from './pages/StudentDetails'
import {
  findStudentByIdentifier,
  getAllStudents,
  getStudentAcademicSummary,
  getStudentEvents,
  getStudentExaminations,
} from './services/studentService'
import {
  getAttendanceAverages,
  getAttendanceSummary,
  getAvailableSemesters,
  getDayWiseAttendance,
  getMonthsForSemester,
  getMonthlyAttendanceTrend,
  getSubjectAttendance,
  getWeeklyAttendance,
} from './services/attendanceService'
import {
  getAvailableHeadcountDates,
  getDailyHeadcountTrend,
  getHeadcountByDate,
} from './services/headcountService'

const DEFAULT_STUDENT_ID = 'STU2026001'

export default function App() {
  const allStudents = useMemo(() => getAllStudents(), [])
  const availableSemesters = useMemo(() => getAvailableSemesters(), [])
  const headcountTrend = useMemo(() => getDailyHeadcountTrend(), [])
  const headcountDates = useMemo(() => getAvailableHeadcountDates(), [])

  const [selectedHeadcountDate, setSelectedHeadcountDate] = useState(
    () => headcountDates[0] || ''
  )

  const [activeSection, setActiveSection] = useState('dashboard')
  const [isParentView, setIsParentView] = useState(false)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const [selectedStudent, setSelectedStudent] = useState(() =>
    findStudentByIdentifier(DEFAULT_STUDENT_ID)
  )
  const [searchQuery, setSearchQuery] = useState(DEFAULT_STUDENT_ID)
  const [searchError, setSearchError] = useState('')

  const [selectedSemester, setSelectedSemester] = useState(availableSemesters[0] || 4)
  const [selectedMonth, setSelectedMonth] = useState('All')

  const availableMonths = useMemo(
    () => getMonthsForSemester(selectedSemester),
    [selectedSemester]
  )

  const handleSemesterChange = (nextSemester) => {
    setSelectedSemester(nextSemester)
    setSelectedMonth('All')
  }

  const handleSearch = (rawQuery) => {
    const trimmed = rawQuery.trim()
    if (!trimmed) {
      setSearchError('Please enter a Student ID (e.g., STU2026001) or MRU ID (e.g., MRU2026001).')
      return
    }

    const match = findStudentByIdentifier(trimmed)
    if (!match) {
      setSearchError(
        `No student record found for "${trimmed}". Try STU2026001–STU2026006 or MRU2026001–MRU2026006.`
      )
      return
    }

    setSearchError('')
    setSelectedStudent(match)
    setSearchQuery(trimmed.toUpperCase())
    setSelectedSemester(match.semester)
    setSelectedMonth('All')
  }

  const handleClearSearch = () => {
    setSearchQuery('')
    setSearchError('')
    setSelectedStudent(null)
  }

  const handleSelectStudent = (student) => {
    setSelectedStudent(student)
    setSearchQuery(student.studentId)
    setSearchError('')
    setSelectedSemester(student.semester)
    setSelectedMonth('All')
    setActiveSection('dashboard')
  }

  // Derived student-specific data (all dynamically calculated from service layer)
  const studentId = selectedStudent?.studentId

  const attendanceSummary = useMemo(() => {
    if (!studentId) return { conducted: 0, attended: 0, absent: 0, percentage: 0 }
    return getAttendanceSummary({
      studentId,
      semester: selectedSemester,
      month: selectedMonth,
    })
  }, [studentId, selectedSemester, selectedMonth])

  const subjectAttendance = useMemo(() => {
    if (!studentId) return []
    return getSubjectAttendance({
      studentId,
      semester: selectedSemester,
      month: selectedMonth,
    })
  }, [studentId, selectedSemester, selectedMonth])

  const monthlyTrend = useMemo(() => {
    if (!studentId) return []
    return getMonthlyAttendanceTrend({
      studentId,
      semester: selectedSemester,
    })
  }, [studentId, selectedSemester])

  const weeklyAttendance = useMemo(() => {
    if (!studentId) return []
    return getWeeklyAttendance({
      studentId,
      semester: selectedSemester,
      month: selectedMonth,
    })
  }, [studentId, selectedSemester, selectedMonth])

  const dayWiseAttendance = useMemo(() => {
    if (!studentId) return []
    return getDayWiseAttendance({
      studentId,
      semester: selectedSemester,
      month: selectedMonth,
    })
  }, [studentId, selectedSemester, selectedMonth])

  const attendanceAverages = useMemo(() => {
    if (!studentId) {
      return {
        monthlyAverage: 0,
        weeklyAverage: 0,
        monthsCount: 0,
        weeksCount: 0,
        dayCounts: { total: 0, present: 0, partial: 0, absent: 0 },
      }
    }
    return getAttendanceAverages({
      studentId,
      semester: selectedSemester,
      month: selectedMonth,
    })
  }, [studentId, selectedSemester, selectedMonth])

  const examRows = useMemo(() => {
    if (!studentId) return []
    return getStudentExaminations(studentId, selectedSemester)
  }, [studentId, selectedSemester])

  const academicSummary = useMemo(() => {
    if (!studentId) return { obtained: 0, maxTotal: 0, percentage: 0 }
    return getStudentAcademicSummary(studentId, selectedSemester)
  }, [studentId, selectedSemester])

  const selectedHeadcount = useMemo(
    () => getHeadcountByDate(selectedHeadcountDate),
    [selectedHeadcountDate]
  )

  const events = useMemo(() => {
    if (!studentId) return []
    return getStudentEvents(studentId)
  }, [studentId])

  // Parent Presentation Mode hides the sidebar and administrative navigation completely
  if (isParentView) {
    return (
      <StudentDetails
        mode="parent"
        student={selectedStudent}
        semester={selectedSemester}
        attendanceSummary={attendanceSummary}
        subjectAttendance={subjectAttendance}
        examRows={examRows}
        academicSummary={academicSummary}
        events={events}
        onExitParentView={() => setIsParentView(false)}
      />
    )
  }

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <Sidebar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          activeSection={activeSection}
          selectedStudent={selectedStudent}
          onOpenMenu={() => setIsSidebarOpen(true)}
          onEnterParentView={() => setIsParentView(true)}
        />

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {activeSection === 'dashboard' ? (
            <Dashboard
              searchQuery={searchQuery}
              onSearchQueryChange={(val) => {
                setSearchQuery(val)
                if (searchError) setSearchError('')
              }}
              onSearch={handleSearch}
              onClearSearch={handleClearSearch}
              searchError={searchError}
              student={selectedStudent}
              attendanceSummary={attendanceSummary}
              academicSummary={academicSummary}
              eventsCount={events.length}
              semester={selectedSemester}
              onNavigate={setActiveSection}
            />
          ) : (
            <StudentDetails
              mode={activeSection}
              student={selectedStudent}
              allStudents={allStudents}
              searchQuery={searchQuery}
              onSearchQueryChange={(val) => {
                setSearchQuery(val)
                if (searchError) setSearchError('')
              }}
              onSearch={handleSearch}
              onClearSearch={handleClearSearch}
              searchError={searchError}
              onSelectStudent={handleSelectStudent}
              semester={selectedSemester}
              availableSemesters={availableSemesters}
              onSemesterChange={handleSemesterChange}
              month={selectedMonth}
              availableMonths={availableMonths}
              onMonthChange={setSelectedMonth}
              attendanceSummary={attendanceSummary}
              attendanceAverages={attendanceAverages}
              monthlyTrend={monthlyTrend}
              weeklyAttendance={weeklyAttendance}
              dayWiseAttendance={dayWiseAttendance}
              subjectAttendance={subjectAttendance}
              examRows={examRows}
              academicSummary={academicSummary}
              events={events}
              headcountTrend={headcountTrend}
              selectedHeadcount={selectedHeadcount}
              headcountDates={headcountDates}
              onHeadcountDateChange={setSelectedHeadcountDate}
              onOpenSearch={() => setActiveSection('search')}
            />
          )}
        </main>
      </div>
    </div>
  )
}
