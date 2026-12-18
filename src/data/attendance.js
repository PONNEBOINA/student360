import { SEMESTER_MONTHS, SUBJECT_MAP, TIME_SLOTS, WEEKLY_TIMETABLE } from './timetable'

/**
 * Deterministic simulated period-wise attendance generator.
 * All subject-wise totals, monthly trends, and overall attendance percentages
 * are computed directly from these individual class records.
 *
 * Replace generatePeriodAttendanceRecords() with a MongoDB / Google Sheets fetch
 * in src/services/attendanceService.js when connecting a live backend.
 */

const MONTH_INDEX = {
  January: 0,
  February: 1,
  March: 2,
  April: 3,
  August: 7,
  September: 8,
  October: 9,
  November: 10,
}

const TIME_SLOT_MAP = Object.fromEntries(TIME_SLOTS.map((slot) => [slot.period, slot.time]))

// Distinct per-student subject attendance tendencies (0–1)
const STUDENT_ATTENDANCE_PROFILES = {
  STU2026001: {
    3: { ENG: 0.9, MTH: 0.88, PHY: 0.86, PRC: 0.94, DSA: 0.92, DEL: 0.85 },
    4: { ENG: 0.92, MTH: 0.89, PHY: 0.88, PRC: 0.96, DSA: 0.94, DEL: 0.86 },
  },
  STU2026002: {
    3: { ENG: 0.95, MTH: 0.94, PHY: 0.92, PRC: 0.97, DSA: 0.96, DEL: 0.93 },
    4: { ENG: 0.96, MTH: 0.95, PHY: 0.94, PRC: 0.98, DSA: 0.96, DEL: 0.94 },
  },
  STU2026003: {
    3: { ENG: 0.82, MTH: 0.78, PHY: 0.75, PRC: 0.8, DSA: 0.77, DEL: 0.84 },
    4: { ENG: 0.81, MTH: 0.76, PHY: 0.78, PRC: 0.79, DSA: 0.76, DEL: 0.86 },
  },
  STU2026004: {
    3: { ENG: 0.89, MTH: 0.86, PHY: 0.88, PRC: 0.91, DSA: 0.92, DEL: 0.84 },
    4: { ENG: 0.9, MTH: 0.88, PHY: 0.87, PRC: 0.93, DSA: 0.94, DEL: 0.85 },
  },
  STU2026005: {
    3: { ENG: 0.76, MTH: 0.69, PHY: 0.72, PRC: 0.78, DSA: 0.71, DEL: 0.68 },
    4: { ENG: 0.75, MTH: 0.68, PHY: 0.7, PRC: 0.79, DSA: 0.72, DEL: 0.67 },
  },
  STU2026006: {
    3: { ENG: 0.86, MTH: 0.84, PHY: 0.82, PRC: 0.88, DSA: 0.85, DEL: 0.83 },
    4: { ENG: 0.88, MTH: 0.85, PHY: 0.84, PRC: 0.9, DSA: 0.87, DEL: 0.82 },
  },
}

// Slight month-by-month wave so the monthly trend chart looks natural
const MONTH_DRIFT = {
  August: -0.02,
  September: 0.01,
  October: -0.015,
  November: 0.025,
  January: -0.025,
  February: 0.015,
  March: 0.005,
  April: 0.02,
}

function hashSeed(input) {
  let hash = 2166136261
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return (hash >>> 0) / 4294967295
}

function getMondayDatesForMonth(year, monthIndex, count = 3) {
  const dates = []
  const cursor = new Date(Date.UTC(year, monthIndex, 1))
  while (cursor.getUTCDay() !== 1) {
    cursor.setUTCDate(cursor.getUTCDate() + 1)
  }
  for (let i = 0; i < count; i += 1) {
    dates.push(new Date(cursor))
    cursor.setUTCDate(cursor.getUTCDate() + 7)
  }
  return dates
}

function toIsoDate(date) {
  const y = date.getUTCFullYear()
  const m = String(date.getUTCMonth() + 1).padStart(2, '0')
  const d = String(date.getUTCDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function generatePeriodAttendanceRecords() {
  const records = []

  Object.entries(STUDENT_ATTENDANCE_PROFILES).forEach(([studentId, semesterMap]) => {
    Object.entries(semesterMap).forEach(([semesterKey, subjectRates]) => {
      const semester = Number(semesterKey)
      const year = semester === 3 ? 2025 : 2026
      const months = SEMESTER_MONTHS[semester] || []
      const avgRate =
        Object.values(subjectRates).reduce((sum, val) => sum + val, 0) /
        Object.values(subjectRates).length

      months.forEach((month) => {
        const monthIndex = MONTH_INDEX[month]
        const mondays = getMondayDatesForMonth(year, monthIndex, 3)

        mondays.forEach((monday, weekIdx) => {
          WEEKLY_TIMETABLE.forEach((dayEntry, dayIdx) => {
            const classDate = new Date(monday)
            classDate.setUTCDate(monday.getUTCDate() + dayIdx)
            const isoDate = toIsoDate(classDate)

            // Realistic occasional full-day absence based on student tendency
            const fullDayAbsentProb = Math.min(0.22, Math.max(0.02, (1 - avgRate) * 0.72))
            const isFullDayAbsent =
              hashSeed(`${studentId}-${semester}-${isoDate}-FULLDAY`) < fullDayAbsentProb

            dayEntry.slots.forEach((slot) => {
              const subject = SUBJECT_MAP[slot.subjectCode]
              const baseRate = subjectRates[slot.subjectCode] ?? 0.85
              const drift = MONTH_DRIFT[month] ?? 0
              // Adjust single-period rate slightly upward since full-day leaves handle part of absences
              const periodPresentRate = Math.min(
                0.99,
                Math.max(0.7, baseRate + drift + fullDayAbsentProb * 0.65)
              )
              const roll = hashSeed(
                `${studentId}-${semester}-${isoDate}-P${slot.period}-${slot.subjectCode}`
              )

              records.push({
                id: `${studentId}-S${semester}-${isoDate}-P${slot.period}`,
                studentId,
                semester,
                month,
                week: weekIdx + 1,
                date: isoDate,
                day: dayEntry.day,
                period: slot.period,
                time: TIME_SLOT_MAP[slot.period] || '',
                room: slot.room,
                sessionType: slot.type,
                subjectCode: slot.subjectCode,
                subjectName: subject ? subject.name : slot.subjectCode,
                status: isFullDayAbsent || roll >= periodPresentRate ? 'Absent' : 'Present',
                isSimulated: true,
              })
            })
          })
        })
      })
    })
  })

  return records
}

export const ATTENDANCE_RECORDS = generatePeriodAttendanceRecords()
