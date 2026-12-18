import { STUDENTS } from '../data/students'
import { EXAMINATION_RESULTS } from '../data/examinations'
import { EVENTS_BY_STUDENT } from '../data/events'
import { calculateOverallAcademicPerformance } from '../utils/calculations'

/**
 * Student data access layer.
 * All UI components consume data through these functions so switching to
 * MongoDB REST APIs or Google Sheets later requires editing only this module.
 */

export function getAllStudents() {
  return [...STUDENTS]
}

export function findStudentByIdentifier(rawQuery) {
  if (!rawQuery) return null
  const normalized = rawQuery.trim().toUpperCase()
  if (!normalized) return null

  return (
    STUDENTS.find(
      (student) =>
        student.studentId.toUpperCase() === normalized ||
        student.mruId.toUpperCase() === normalized
    ) || null
  )
}

export function filterStudentsByQuery(rawQuery) {
  if (!rawQuery || !rawQuery.trim()) return [...STUDENTS]
  const q = rawQuery.trim().toLowerCase()

  return STUDENTS.filter(
    (student) =>
      student.studentId.toLowerCase().includes(q) ||
      student.mruId.toLowerCase().includes(q) ||
      student.name.toLowerCase().includes(q) ||
      student.department.toLowerCase().includes(q)
  )
}

export function getStudentExaminations(studentId, semester) {
  const byStudent = EXAMINATION_RESULTS[studentId]
  if (!byStudent) return []
  return byStudent[semester] ? [...byStudent[semester]] : []
}

export function getStudentAcademicSummary(studentId, semester) {
  const rows = getStudentExaminations(studentId, semester)
  return calculateOverallAcademicPerformance(rows)
}

export function getStudentEvents(studentId) {
  return EVENTS_BY_STUDENT[studentId] ? [...EVENTS_BY_STUDENT[studentId]] : []
}
