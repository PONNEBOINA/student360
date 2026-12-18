import { ArrowLeft, Printer } from 'lucide-react'
import StudentSearch from '../components/StudentSearch'
import StudentProfile from '../components/StudentProfile'
import AttendanceSummary from '../components/AttendanceSummary'
import SubjectAttendance from '../components/SubjectAttendance'
import ExaminationTable from '../components/ExaminationTable'
import EventsTable from '../components/EventsTable'
import HeadcountOverview from '../components/HeadcountOverview'
import { getAttendanceTone } from '../utils/calculations'

function EmptyStudentState({ onOpenSearch }) {
  return (
    <div className="mx-auto max-w-2xl rounded-xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
      <h2 className="text-base font-semibold text-slate-900">Select a student record</h2>
      <p className="mt-1 text-sm text-slate-500">
        Search using a Student ID or MRU ID to view attendance, examination results, and event records.
      </p>
      <button
        type="button"
        onClick={onOpenSearch}
        className="mt-5 inline-flex h-10 items-center justify-center rounded-lg bg-[#0f1e36] px-4 text-sm font-medium text-white hover:bg-[#162a4a]"
      >
        Go to Student Search
      </button>
    </div>
  )
}

export default function StudentDetails({
  mode,
  student,
  allStudents,
  searchQuery,
  onSearchQueryChange,
  onSearch,
  onClearSearch,
  searchError,
  onSelectStudent,
  semester,
  availableSemesters,
  onSemesterChange,
  month,
  availableMonths,
  onMonthChange,
  attendanceSummary,
  attendanceAverages,
  monthlyTrend,
  weeklyAttendance,
  dayWiseAttendance,
  subjectAttendance,
  examRows,
  academicSummary,
  events,
  headcountTrend,
  selectedHeadcount,
  headcountDates,
  onHeadcountDateChange,
  onExitParentView,
  onOpenSearch,
}) {
  // Formal Parent Presentation Mode
  if (mode === 'parent') {
    if (!student) {
      return <EmptyStudentState onOpenSearch={onExitParentView} />
    }

    const reportDate = new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    })
    const attendanceTone = getAttendanceTone(attendanceSummary.percentage)

    return (
      <div className="min-h-screen bg-slate-100 px-4 py-6 sm:px-6 lg:py-8 print:bg-white print:p-0">
        {/* Top Action Bar (hidden when printing) */}
        <div className="mx-auto mb-5 flex max-w-5xl flex-wrap items-center justify-between gap-3 print:hidden">
          <button
            type="button"
            onClick={onExitParentView}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-xs transition-colors hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Portal</span>
          </button>

          <div className="flex items-center gap-2.5">
            <span className="hidden text-xs font-medium text-slate-500 sm:inline">
              Parent Presentation Mode · Semester {semester}
            </span>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0f1e36] px-4 py-2 text-sm font-medium text-white shadow-xs transition-colors hover:bg-[#162a4a]"
            >
              <Printer className="h-4 w-4" />
              <span>Print / Download PDF</span>
            </button>
          </div>
        </div>

        {/* Formal Printable Report Sheet */}
        <article className="print-report mx-auto max-w-5xl space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          {/* Formal Institution Header */}
          <header className="flex flex-col justify-between gap-4 border-b-2 border-[#0f1e36] pb-5 sm:flex-row sm:items-end">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-[#0f1e36] text-sm font-bold tracking-wider text-white">
                MRU
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight text-slate-900">
                  MRU – Student Academic Performance Report
                </h1>
                <p className="mt-0.5 text-xs text-slate-500">
                  Official Parent Consultation Summary · Academic Year {student.academicYear}
                </p>
              </div>
            </div>

            <div className="text-left text-xs text-slate-500 sm:text-right">
              <div>
                Report Date: <span className="font-medium text-slate-800">{reportDate}</span>
              </div>
              <div className="mt-0.5">
                Semester: <span className="font-medium text-slate-800">Semester {semester}</span>
              </div>
            </div>
          </header>

          {/* Student Profile */}
          <StudentProfile student={student} compact />

          {/* Summary Strip */}
          <section className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-slate-50/60 p-4 sm:grid-cols-3 print-break-inside-avoid">
            <div className="sm:border-r sm:border-slate-200 sm:pr-4">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                Overall Attendance
              </div>
              <div className={`mt-1 text-2xl font-semibold tabular-nums ${attendanceTone.textClass}`}>
                {attendanceSummary.percentage.toFixed(1)}%
              </div>
              <div className="mt-0.5 text-xs text-slate-500 tabular-nums">
                {attendanceSummary.attended} / {attendanceSummary.conducted} classes attended
              </div>
            </div>

            <div className="sm:border-r sm:border-slate-200 sm:px-4">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                Academic Performance
              </div>
              <div className="mt-1 text-2xl font-semibold tabular-nums text-slate-900">
                {academicSummary.percentage.toFixed(1)}%
              </div>
              <div className="mt-0.5 text-xs text-slate-500 tabular-nums">
                {academicSummary.obtained} / {academicSummary.maxTotal} total marks
              </div>
            </div>

            <div className="sm:pl-4">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                Events Participated
              </div>
              <div className="mt-1 text-2xl font-semibold tabular-nums text-slate-900">
                {events.length}
              </div>
              <div className="mt-0.5 text-xs text-slate-500">
                Verified co-curricular activities
              </div>
            </div>
          </section>

          {/* Subject-wise Attendance */}
          <SubjectAttendance subjects={subjectAttendance} showSimulatedTools={false} printMode />

          {/* Examination Results */}
          <ExaminationTable rows={examRows} semester={semester} showChart={false} printMode />

          {/* Events Participation */}
          <EventsTable events={events} printMode />

          {/* Guardian & Advisory Footer */}
          <footer className="border-t border-slate-200 pt-6 print-break-inside-avoid">
            <div className="grid grid-cols-1 gap-8 text-xs text-slate-600 sm:grid-cols-3">
              <div>
                <div className="mb-8 h-px bg-slate-300" />
                <div className="font-semibold text-slate-800">Faculty Advisor</div>
                <div className="text-slate-500">{student.advisor}</div>
              </div>
              <div>
                <div className="mb-8 h-px bg-slate-300" />
                <div className="font-semibold text-slate-800">Parent / Guardian</div>
                <div className="text-slate-500">{student.guardianName}</div>
              </div>
              <div>
                <div className="mb-8 h-px bg-slate-300" />
                <div className="font-semibold text-slate-800">Head of Department</div>
                <div className="text-slate-500">{student.department}</div>
              </div>
            </div>
            <p className="mt-6 text-center text-[11px] text-slate-400">
              Demonstration report generated from simulated university records · MRU Student 360° Portal
            </p>
          </footer>
        </article>
      </div>
    )
  }

  // Dedicated Student Search View
  if (mode === 'search') {
    return (
      <div className="mx-auto max-w-6xl space-y-6">
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
          <h2 className="text-base font-semibold text-slate-900">Search Student</h2>
          <p className="mt-0.5 mb-4 text-xs text-slate-500">
            Both Student ID and MRU ID open the exact same student record. Press Enter or click Search.
          </p>
          <StudentSearch
            value={searchQuery}
            onChange={onSearchQueryChange}
            onSearch={onSearch}
            onClear={onClearSearch}
            errorMessage={searchError}
            placeholder="Search using Student ID or MRU ID"
          />
        </section>

        <section className="rounded-xl border border-slate-200 bg-white shadow-xs">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
            <div>
              <h2 className="text-base font-semibold text-slate-900">Student Directory (Demo)</h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Select any student below to switch the active record instantly
              </p>
            </div>
            <span className="text-xs font-medium text-slate-500 tabular-nums">
              {allStudents.length} students
            </span>
          </div>

          <div className="table-scroll overflow-x-auto">
            <table className="w-full min-w-[700px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <th className="px-5 py-3 sm:px-6">Student Name</th>
                  <th className="px-4 py-3">Student ID</th>
                  <th className="px-4 py-3">MRU ID</th>
                  <th className="px-4 py-3">Department</th>
                  <th className="px-4 py-3">Section</th>
                  <th className="px-5 py-3 text-right sm:px-6">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {allStudents.map((item) => {
                  const isSelected = student?.studentId === item.studentId
                  return (
                    <tr
                      key={item.studentId}
                      className={isSelected ? 'bg-blue-50/50' : 'hover:bg-slate-50/60'}
                    >
                      <td className="px-5 py-3.5 sm:px-6">
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-700">
                            {item.initials}
                          </div>
                          <div>
                            <div className="font-medium text-slate-900">{item.name}</div>
                            <div className="text-xs text-slate-400">Semester {item.semester}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 tabular-nums text-slate-700">{item.studentId}</td>
                      <td className="px-4 py-3.5 tabular-nums text-slate-700">{item.mruId}</td>
                      <td className="px-4 py-3.5 text-slate-600">{item.department}</td>
                      <td className="px-4 py-3.5 text-slate-600">{item.section}</td>
                      <td className="px-5 py-3.5 text-right sm:px-6">
                        <button
                          type="button"
                          onClick={() => onSelectStudent(item)}
                          className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                            isSelected
                              ? 'border border-blue-200 bg-blue-100 text-blue-800'
                              : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          {isSelected ? 'Selected' : 'View Record'}
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    )
  }

  // Campus-wide Headcount View (800 students across all sections)
  if (mode === 'headcount') {
    return (
      <HeadcountOverview
        trend={headcountTrend}
        selectedRecord={selectedHeadcount}
        availableDates={headcountDates}
        onSelectDate={onHeadcountDateChange}
      />
    )
  }

  if (!student) {
    return <EmptyStudentState onOpenSearch={onOpenSearch} />
  }

  // Attendance Section (Monthly Average, Weekly Average, Day-wise Present / Absent)
  if (mode === 'attendance') {
    return (
      <div className="mx-auto max-w-6xl space-y-6">
        <StudentProfile student={student} compact />
        <AttendanceSummary
          summary={attendanceSummary}
          averages={attendanceAverages}
          monthlyTrend={monthlyTrend}
          weeklyRows={weeklyAttendance}
          dayRows={dayWiseAttendance}
          semester={semester}
          availableSemesters={availableSemesters}
          month={month}
          availableMonths={availableMonths}
          onSemesterChange={onSemesterChange}
          onMonthChange={onMonthChange}
        />
      </div>
    )
  }

  // Examination Results Section
  if (mode === 'examinations') {
    return (
      <div className="mx-auto max-w-6xl space-y-6">
        <StudentProfile student={student} compact />
        <ExaminationTable
          rows={examRows}
          semester={semester}
          availableSemesters={availableSemesters}
          onSemesterChange={onSemesterChange}
          showChart
        />
      </div>
    )
  }

  // Events & Activities Section
  if (mode === 'events') {
    return (
      <div className="mx-auto max-w-6xl space-y-6">
        <StudentProfile student={student} compact />
        <EventsTable events={events} />
      </div>
    )
  }

  return null
}
