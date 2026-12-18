/**
 * Simulated subject catalog and weekly academic timetable.
 * Used to generate period-wise attendance records dynamically.
 */

export const SUBJECTS = [
  { code: 'ENG', name: 'English', hasLab: false, faculty: 'Dr. Meenakshi Sen', credits: 3 },
  { code: 'MTH', name: 'Mathematics', hasLab: false, faculty: 'Dr. R. K. Gupta', credits: 4 },
  { code: 'PHY', name: 'Physics', hasLab: true, faculty: 'Prof. Sandeep Bhat', credits: 4 },
  { code: 'PRC', name: 'Programming in C', hasLab: true, faculty: 'Prof. Anjali Mehta', credits: 4 },
  { code: 'DSA', name: 'Data Structures', hasLab: true, faculty: 'Dr. Vivek Joshi', credits: 4 },
  { code: 'DEL', name: 'Digital Electronics', hasLab: true, faculty: 'Prof. Harish Nair', credits: 3 },
]

export const TIME_SLOTS = [
  { period: 1, label: 'P1', time: '09:00 – 09:50' },
  { period: 2, label: 'P2', time: '10:00 – 10:50' },
  { period: 3, label: 'P3', time: '11:10 – 12:00' },
  { period: 4, label: 'P4', time: '01:00 – 01:50' },
  { period: 5, label: 'P5', time: '02:00 – 02:50' },
]

// 5 working days x 5 periods = 25 simulated periods per week
export const WEEKLY_TIMETABLE = [
  {
    day: 'Monday',
    slots: [
      { period: 1, subjectCode: 'MTH', room: 'B-201', type: 'Lecture' },
      { period: 2, subjectCode: 'PRC', room: 'B-204', type: 'Lecture' },
      { period: 3, subjectCode: 'PHY', room: 'Lab-102', type: 'Lab' },
      { period: 4, subjectCode: 'ENG', room: 'A-105', type: 'Lecture' },
      { period: 5, subjectCode: 'DSA', room: 'B-204', type: 'Lecture' },
    ],
  },
  {
    day: 'Tuesday',
    slots: [
      { period: 1, subjectCode: 'DSA', room: 'B-204', type: 'Lecture' },
      { period: 2, subjectCode: 'DEL', room: 'B-301', type: 'Lecture' },
      { period: 3, subjectCode: 'MTH', room: 'B-201', type: 'Lecture' },
      { period: 4, subjectCode: 'PRC', room: 'Lab-201', type: 'Lab' },
      { period: 5, subjectCode: 'ENG', room: 'A-105', type: 'Lecture' },
    ],
  },
  {
    day: 'Wednesday',
    slots: [
      { period: 1, subjectCode: 'PHY', room: 'B-103', type: 'Lecture' },
      { period: 2, subjectCode: 'ENG', room: 'A-105', type: 'Lecture' },
      { period: 3, subjectCode: 'DSA', room: 'Lab-202', type: 'Lab' },
      { period: 4, subjectCode: 'MTH', room: 'B-201', type: 'Lecture' },
      { period: 5, subjectCode: 'DEL', room: 'Lab-305', type: 'Lab' },
    ],
  },
  {
    day: 'Thursday',
    slots: [
      { period: 1, subjectCode: 'PRC', room: 'B-204', type: 'Lecture' },
      { period: 2, subjectCode: 'PHY', room: 'B-103', type: 'Lecture' },
      { period: 3, subjectCode: 'DEL', room: 'B-301', type: 'Lecture' },
      { period: 4, subjectCode: 'DSA', room: 'B-204', type: 'Lecture' },
      { period: 5, subjectCode: 'MTH', room: 'B-201', type: 'Lecture' },
    ],
  },
  {
    day: 'Friday',
    slots: [
      { period: 1, subjectCode: 'DEL', room: 'B-301', type: 'Lecture' },
      { period: 2, subjectCode: 'DSA', room: 'B-204', type: 'Lecture' },
      { period: 3, subjectCode: 'ENG', room: 'A-105', type: 'Lecture' },
      { period: 4, subjectCode: 'PHY', room: 'B-103', type: 'Lecture' },
      { period: 5, subjectCode: 'PRC', room: 'B-204', type: 'Lecture' },
    ],
  },
]

export const SEMESTER_MONTHS = {
  3: ['August', 'September', 'October', 'November'],
  4: ['January', 'February', 'March', 'April'],
}

export const SUBJECT_MAP = Object.fromEntries(SUBJECTS.map((subject) => [subject.code, subject]))
