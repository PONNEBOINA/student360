import { ATTENDANCE_RECORDS } from '../data/attendance'
import { SEMESTER_MONTHS, SUBJECTS, TIME_SLOTS, WEEKLY_TIMETABLE } from '../data/timetable'
import {
  calculateAttendanceStats,
  calculateAveragePercentage,
  groupAttendanceByDay,
  groupAttendanceByMonth,
  groupAttendanceByWeek,
  groupAttendanceBySubject,
  summarizeDayStatuses,
} from '../utils/calculations'

/**
 * Attendance data access layer.
 * Filters period-wise records and derives summary, subject-wise, and monthly metrics.
 * Swap the source array with API responses when integrating MongoDB / Google Sheets.
 */

export function getAvailableSemesters() {
  return Object.keys(SEMESTER_MONTHS)
    .map(Number)
    .sort((a, b) => b - a)
}

export function getMonthsForSemester(semester) {
  return SEMESTER_MONTHS[semester] ? [...SEMESTER_MONTHS[semester]] : []
}

export function getTimetable() {
  return {
    subjects: [...SUBJECTS],
    timeSlots: [...TIME_SLOTS],
    schedule: [...WEEKLY_TIMETABLE],
  }
}

export function getAttendanceRecords({ studentId, semester, month = 'All' }) {
  return ATTENDANCE_RECORDS.filter((record) => {
    if (record.studentId !== studentId) return false
    if (semester && record.semester !== Number(semester)) return false
    if (month && month !== 'All' && record.month !== month) return false
    return true
  })
}

export function getAttendanceSummary({ studentId, semester, month = 'All' }) {
  const filteredRecords = getAttendanceRecords({ studentId, semester, month })
  return calculateAttendanceStats(filteredRecords)
}

export function getSubjectAttendance({ studentId, semester, month = 'All' }) {
  const filteredRecords = getAttendanceRecords({ studentId, semester, month })
  return groupAttendanceBySubject(filteredRecords, SUBJECTS)
}

export function getMonthlyAttendanceTrend({ studentId, semester }) {
  const semesterRecords = getAttendanceRecords({ studentId, semester, month: 'All' })
  const monthOrder = getMonthsForSemester(semester)
  return groupAttendanceByMonth(semesterRecords, monthOrder)
}

export function getWeeklyAttendance({ studentId, semester, month = 'All' }) {
  const filteredRecords = getAttendanceRecords({ studentId, semester, month })
  const monthOrder = getMonthsForSemester(semester)
  return groupAttendanceByWeek(filteredRecords, monthOrder)
}

export function getDayWiseAttendance({ studentId, semester, month = 'All' }) {
  const filteredRecords = getAttendanceRecords({ studentId, semester, month })
  return groupAttendanceByDay(filteredRecords)
}

export function getAttendanceAverages({ studentId, semester, month = 'All' }) {
  const monthlyTrend = getMonthlyAttendanceTrend({ studentId, semester })
  const weeklyRows = getWeeklyAttendance({ studentId, semester, month })
  const dayRows = getDayWiseAttendance({ studentId, semester, month })
  const activeMonthRow =
    month && month !== 'All' ? monthlyTrend.find((m) => m.month === month) : null

  return {
    monthlyAverage: activeMonthRow
      ? activeMonthRow.percentage
      : calculateAveragePercentage(monthlyTrend),
    weeklyAverage: calculateAveragePercentage(weeklyRows),
    monthsCount: activeMonthRow ? 1 : monthlyTrend.length,
    weeksCount: weeklyRows.length,
    dayCounts: summarizeDayStatuses(dayRows),
  }
}

export function getRecentPeriodRecords({ studentId, semester, month = 'All', limit = 25 }) {
  const filtered = getAttendanceRecords({ studentId, semester, month })
  return filtered
    .slice()
    .sort((a, b) => {
      if (a.date !== b.date) return b.date.localeCompare(a.date)
      return a.period - b.period
    })
    .slice(0, limit)
}
