/**
 * Local dummy examination marks.
 * Every subject totals 100 marks for transparent reporting to students and parents:
 * - Theory-only (English, Mathematics): Minor 1 (20) + Minor 2 (20) + Semester Exam (60) = 100
 * - Theory + Lab (Physics, Programming in C, Data Structures, Digital Electronics):
 *     Minor 1 (15) + Minor 2 (15) + Lab Internal (10) + Lab External (10) + Semester Exam (50) = 100
 */

const THEORY_MAX = {
  minor1: 20,
  minor2: 20,
  labInternal: null,
  labExternal: null,
  semesterExam: 60,
}

const LAB_MAX = {
  minor1: 15,
  minor2: 15,
  labInternal: 10,
  labExternal: 10,
  semesterExam: 50,
}

function theoryRow(subjectCode, subject, minor1, minor2, semesterExam) {
  return {
    subjectCode,
    subject,
    minor1,
    minor2,
    labInternal: null,
    labExternal: null,
    semesterExam,
    maxMarks: THEORY_MAX,
  }
}

function labRow(subjectCode, subject, minor1, minor2, labInternal, labExternal, semesterExam) {
  return {
    subjectCode,
    subject,
    minor1,
    minor2,
    labInternal,
    labExternal,
    semesterExam,
    maxMarks: LAB_MAX,
  }
}

export const EXAMINATION_RESULTS = {
  STU2026001: {
    3: [
      theoryRow('ENG', 'English', 16, 17, 48),
      theoryRow('MTH', 'Mathematics', 17, 16, 49),
      labRow('PHY', 'Physics', 12, 13, 8, 9, 41),
      labRow('PRC', 'Programming in C', 14, 13, 9, 9, 43),
      labRow('DSA', 'Data Structures', 13, 14, 9, 8, 42),
      labRow('DEL', 'Digital Electronics', 12, 12, 8, 8, 39),
    ],
    4: [
      theoryRow('ENG', 'English', 17, 18, 51),
      theoryRow('MTH', 'Mathematics', 18, 17, 52),
      labRow('PHY', 'Physics', 13, 13, 9, 9, 42),
      labRow('PRC', 'Programming in C', 14, 14, 10, 9, 45),
      labRow('DSA', 'Data Structures', 14, 13, 9, 9, 44),
      labRow('DEL', 'Digital Electronics', 12, 13, 8, 9, 41),
    ],
  },
  STU2026002: {
    3: [
      theoryRow('ENG', 'English', 18, 18, 53),
      theoryRow('MTH', 'Mathematics', 19, 18, 54),
      labRow('PHY', 'Physics', 14, 13, 9, 9, 45),
      labRow('PRC', 'Programming in C', 14, 15, 10, 9, 46),
      labRow('DSA', 'Data Structures', 14, 14, 10, 9, 46),
      labRow('DEL', 'Digital Electronics', 13, 14, 9, 9, 44),
    ],
    4: [
      theoryRow('ENG', 'English', 19, 18, 54),
      theoryRow('MTH', 'Mathematics', 19, 19, 55),
      labRow('PHY', 'Physics', 14, 14, 9, 10, 46),
      labRow('PRC', 'Programming in C', 15, 14, 10, 10, 47),
      labRow('DSA', 'Data Structures', 14, 15, 10, 9, 47),
      labRow('DEL', 'Digital Electronics', 14, 14, 9, 9, 45),
    ],
  },
  STU2026003: {
    3: [
      theoryRow('ENG', 'English', 14, 13, 41),
      theoryRow('MTH', 'Mathematics', 13, 14, 40),
      labRow('PHY', 'Physics', 11, 10, 7, 8, 36),
      labRow('PRC', 'Programming in C', 11, 12, 8, 7, 37),
      labRow('DSA', 'Data Structures', 10, 11, 7, 8, 35),
      labRow('DEL', 'Digital Electronics', 12, 12, 8, 8, 39),
    ],
    4: [
      theoryRow('ENG', 'English', 14, 15, 43),
      theoryRow('MTH', 'Mathematics', 14, 13, 42),
      labRow('PHY', 'Physics', 11, 11, 8, 8, 38),
      labRow('PRC', 'Programming in C', 12, 12, 8, 8, 39),
      labRow('DSA', 'Data Structures', 11, 11, 8, 7, 37),
      labRow('DEL', 'Digital Electronics', 13, 12, 9, 8, 41),
    ],
  },
  STU2026004: {
    3: [
      theoryRow('ENG', 'English', 16, 17, 50),
      theoryRow('MTH', 'Mathematics', 17, 17, 51),
      labRow('PHY', 'Physics', 12, 13, 9, 8, 40),
      labRow('PRC', 'Programming in C', 13, 14, 9, 9, 43),
      labRow('DSA', 'Data Structures', 14, 13, 9, 9, 44),
      labRow('DEL', 'Digital Electronics', 12, 12, 8, 8, 39),
    ],
    4: [
      theoryRow('ENG', 'English', 17, 17, 51),
      theoryRow('MTH', 'Mathematics', 18, 17, 52),
      labRow('PHY', 'Physics', 13, 12, 9, 9, 41),
      labRow('PRC', 'Programming in C', 14, 14, 9, 9, 44),
      labRow('DSA', 'Data Structures', 14, 14, 10, 9, 46),
      labRow('DEL', 'Digital Electronics', 12, 13, 8, 9, 40),
    ],
  },
  STU2026005: {
    3: [
      theoryRow('ENG', 'English', 13, 12, 38),
      theoryRow('MTH', 'Mathematics', 11, 12, 35),
      labRow('PHY', 'Physics', 9, 10, 7, 7, 33),
      labRow('PRC', 'Programming in C', 11, 11, 8, 7, 36),
      labRow('DSA', 'Data Structures', 10, 9, 7, 7, 32),
      labRow('DEL', 'Digital Electronics', 9, 10, 7, 6, 31),
    ],
    4: [
      theoryRow('ENG', 'English', 13, 14, 39),
      theoryRow('MTH', 'Mathematics', 12, 11, 36),
      labRow('PHY', 'Physics', 10, 10, 7, 7, 34),
      labRow('PRC', 'Programming in C', 12, 11, 8, 8, 37),
      labRow('DSA', 'Data Structures', 10, 10, 7, 7, 34),
      labRow('DEL', 'Digital Electronics', 10, 10, 7, 7, 33),
    ],
  },
  STU2026006: {
    3: [
      theoryRow('ENG', 'English', 16, 16, 47),
      theoryRow('MTH', 'Mathematics', 15, 16, 46),
      labRow('PHY', 'Physics', 12, 12, 8, 8, 39),
      labRow('PRC', 'Programming in C', 13, 13, 9, 8, 41),
      labRow('DSA', 'Data Structures', 12, 13, 8, 9, 40),
      labRow('DEL', 'Digital Electronics', 11, 12, 8, 8, 38),
    ],
    4: [
      theoryRow('ENG', 'English', 17, 16, 48),
      theoryRow('MTH', 'Mathematics', 16, 16, 48),
      labRow('PHY', 'Physics', 12, 12, 8, 9, 40),
      labRow('PRC', 'Programming in C', 13, 14, 9, 9, 42),
      labRow('DSA', 'Data Structures', 13, 13, 9, 8, 41),
      labRow('DEL', 'Digital Electronics', 12, 12, 8, 8, 39),
    ],
  },
}
