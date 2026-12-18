/**
 * Pure calculation utilities for attendance, examinations, and formatting.
 * Keeps business formulas centralized and easy to reuse across UI and future API layers.
 */

export function calculatePercentage(part, total, decimals = 1) {
  if (!total || total <= 0) return 0
  return Number(((part / total) * 100).toFixed(decimals))
}

export function calculateAttendanceStats(records = []) {
  const conducted = records.length
  const attended = records.filter((record) => record.status === 'Present').length
  const absent = conducted - attended
  const percentage = calculatePercentage(attended, conducted)

  return {
    conducted,
    attended,
    absent,
    percentage,
  }
}

export function groupAttendanceBySubject(records = [], subjects = []) {
  const map = new Map()

  subjects.forEach((subject) => {
    map.set(subject.code, {
      subjectCode: subject.code,
      subjectName: subject.name,
      hasLab: Boolean(subject.hasLab),
      faculty: subject.faculty,
      conducted: 0,
      attended: 0,
      absent: 0,
      percentage: 0,
    })
  })

  records.forEach((record) => {
    if (!map.has(record.subjectCode)) {
      map.set(record.subjectCode, {
        subjectCode: record.subjectCode,
        subjectName: record.subjectName,
        hasLab: false,
        faculty: '',
        conducted: 0,
        attended: 0,
        absent: 0,
        percentage: 0,
      })
    }

    const entry = map.get(record.subjectCode)
    entry.conducted += 1
    if (record.status === 'Present') {
      entry.attended += 1
    } else {
      entry.absent += 1
    }
  })

  return Array.from(map.values()).map((entry) => ({
    ...entry,
    percentage: calculatePercentage(entry.attended, entry.conducted),
  }))
}

export function groupAttendanceByMonth(records = [], monthOrder = []) {
  const map = new Map()

  monthOrder.forEach((month) => {
    map.set(month, { month, shortMonth: month.slice(0, 3), conducted: 0, attended: 0, absent: 0, percentage: 0 })
  })

  records.forEach((record) => {
    if (!map.has(record.month)) {
      map.set(record.month, {
        month: record.month,
        shortMonth: record.month.slice(0, 3),
        conducted: 0,
        attended: 0,
        absent: 0,
        percentage: 0,
      })
    }
    const entry = map.get(record.month)
    entry.conducted += 1
    if (record.status === 'Present') {
      entry.attended += 1
    } else {
      entry.absent += 1
    }
  })

  return Array.from(map.values())
    .filter((entry) => entry.conducted > 0)
    .map((entry) => ({
      ...entry,
      percentage: calculatePercentage(entry.attended, entry.conducted),
    }))
}

export function calculateSubjectExamTotal(row) {
  const components = [
    { key: 'minor1', value: row.minor1, max: row.maxMarks.minor1 },
    { key: 'minor2', value: row.minor2, max: row.maxMarks.minor2 },
    { key: 'labInternal', value: row.labInternal, max: row.maxMarks.labInternal },
    { key: 'labExternal', value: row.labExternal, max: row.maxMarks.labExternal },
    { key: 'semesterExam', value: row.semesterExam, max: row.maxMarks.semesterExam },
  ]

  let obtained = 0
  let maxTotal = 0

  components.forEach((comp) => {
    if (comp.value !== null && comp.value !== undefined && comp.max) {
      obtained += comp.value
      maxTotal += comp.max
    }
  })

  return {
    obtained,
    maxTotal,
    percentage: calculatePercentage(obtained, maxTotal),
  }
}

export function calculateOverallAcademicPerformance(examRows = []) {
  let totalObtained = 0
  let totalMax = 0

  examRows.forEach((row) => {
    const result = calculateSubjectExamTotal(row)
    totalObtained += result.obtained
    totalMax += result.maxTotal
  })

  return {
    obtained: totalObtained,
    maxTotal: totalMax,
    percentage: calculatePercentage(totalObtained, totalMax),
  }
}

export function getAttendanceTone(percentage) {
  if (percentage >= 85) {
    return {
      label: 'Good',
      barClass: 'bg-blue-600',
      textClass: 'text-emerald-700',
      badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    }
  }
  if (percentage >= 75) {
    return {
      label: 'Satisfactory',
      barClass: 'bg-blue-500',
      textClass: 'text-amber-700',
      badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
    }
  }
  return {
    label: 'Needs Attention',
    barClass: 'bg-rose-500',
    textClass: 'text-rose-700',
    badgeClass: 'bg-rose-50 text-rose-700 border-rose-200',
  }
}

export function formatShortDate(isoDate) {
  if (!isoDate) return '—'
  const date = new Date(`${isoDate}T00:00:00`)
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export function formatCompactDate(isoDate) {
  if (!isoDate) return '—'
  const date = new Date(`${isoDate}T00:00:00`)
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
  })
}

export function calculateAveragePercentage(rows = []) {
  if (!rows.length) return 0
  const sum = rows.reduce((acc, row) => acc + (row.percentage || 0), 0)
  return Number((sum / rows.length).toFixed(1))
}

export function groupAttendanceByWeek(records = [], monthOrder = []) {
  const map = new Map()

  records.forEach((record) => {
    const key = `${record.month}-W${record.week}`
    if (!map.has(key)) {
      map.set(key, {
        key,
        month: record.month,
        week: record.week,
        label: `Week ${record.week}`,
        dates: new Set(),
        conducted: 0,
        attended: 0,
        absent: 0,
      })
    }

    const entry = map.get(key)
    entry.dates.add(record.date)
    entry.conducted += 1
    if (record.status === 'Present') {
      entry.attended += 1
    } else {
      entry.absent += 1
    }
  })

  const orderIndex = (month) => {
    const idx = monthOrder.indexOf(month)
    return idx === -1 ? 999 : idx
  }

  return Array.from(map.values())
    .map((entry) => {
      const sortedDates = Array.from(entry.dates).sort()
      const start = sortedDates[0]
      const end = sortedDates[sortedDates.length - 1]
      return {
        key: entry.key,
        month: entry.month,
        shortMonth: entry.month.slice(0, 3),
        week: entry.week,
        label: `${entry.month.slice(0, 3)} · Week ${entry.week}`,
        dateRange:
          start === end
            ? formatCompactDate(start)
            : `${formatCompactDate(start)} – ${formatCompactDate(end)}`,
        daysCount: sortedDates.length,
        conducted: entry.conducted,
        attended: entry.attended,
        absent: entry.absent,
        percentage: calculatePercentage(entry.attended, entry.conducted),
      }
    })
    .sort((a, b) => {
      const mDiff = orderIndex(a.month) - orderIndex(b.month)
      return mDiff !== 0 ? mDiff : a.week - b.week
    })
}

export function groupAttendanceByDay(records = []) {
  const map = new Map()

  records.forEach((record) => {
    if (!map.has(record.date)) {
      map.set(record.date, {
        date: record.date,
        day: record.day,
        month: record.month,
        week: record.week,
        periods: [],
        conducted: 0,
        attended: 0,
        absent: 0,
      })
    }

    const entry = map.get(record.date)
    entry.periods.push({
      id: record.id,
      period: record.period,
      time: record.time,
      subjectCode: record.subjectCode,
      subjectName: record.subjectName,
      sessionType: record.sessionType,
      status: record.status,
    })
    entry.conducted += 1
    if (record.status === 'Present') {
      entry.attended += 1
    } else {
      entry.absent += 1
    }
  })

  return Array.from(map.values())
    .map((entry) => {
      const sortedPeriods = entry.periods.sort((a, b) => a.period - b.period)
      let dayStatus = 'Present'
      if (entry.attended === 0) {
        dayStatus = 'Absent'
      } else if (entry.absent > 0) {
        dayStatus = 'Partial'
      }

      return {
        ...entry,
        periods: sortedPeriods,
        percentage: calculatePercentage(entry.attended, entry.conducted),
        dayStatus,
      }
    })
    .sort((a, b) => b.date.localeCompare(a.date))
}

export function summarizeDayStatuses(dayRows = []) {
  return dayRows.reduce(
    (acc, row) => {
      acc.total += 1
      if (row.dayStatus === 'Present') acc.present += 1
      else if (row.dayStatus === 'Partial') acc.partial += 1
      else acc.absent += 1
      return acc
    },
    { total: 0, present: 0, partial: 0, absent: 0 }
  )
}
