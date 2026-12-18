/**
 * Simulated daily campus headcount across 10 sections totaling exactly 800 students.
 * Each day's section-level present counts are deterministically balanced so they sum
 * strictly to that day's totalPresent, matching a stock-rate-like trend line.
 *
 * Replace with a MongoDB / Google Sheets fetch in src/services/headcountService.js
 * when integrating live attendance scanners or ERP feeds.
 */

export const TOTAL_STRENGTH = 800

export const SECTIONS = [
  { id: 'CSE-A', name: 'CSE – A', department: 'Computer Science & Engineering', capacity: 80, bias: 0.11 },
  { id: 'CSE-B', name: 'CSE – B', department: 'Computer Science & Engineering', capacity: 80, bias: 0.06 },
  { id: 'CSE-C', name: 'CSE – C', department: 'Computer Science & Engineering', capacity: 80, bias: 0.03 },
  { id: 'CSE-D', name: 'CSE – D', department: 'Computer Science & Engineering', capacity: 80, bias: -0.02 },
  { id: 'ECE-A', name: 'ECE – A', department: 'Electronics & Communication', capacity: 80, bias: -0.05 },
  { id: 'ECE-B', name: 'ECE – B', department: 'Electronics & Communication', capacity: 80, bias: -0.1 },
  { id: 'AIML-A', name: 'AI & ML – A', department: 'Artificial Intelligence & ML', capacity: 80, bias: 0.09 },
  { id: 'AIML-B', name: 'AI & ML – B', department: 'Artificial Intelligence & ML', capacity: 80, bias: 0.02 },
  { id: 'IT-A', name: 'IT – A', department: 'Information Technology', capacity: 80, bias: -0.04 },
  { id: 'IT-B', name: 'IT – B', department: 'Information Technology', capacity: 80, bias: -0.08 },
]

// 15 recent working days with realistic swings (including sharp rises & drops like stock rates)
const DAILY_TOTAL_TARGETS = [
  { date: '2026-03-30', totalPresent: 560 },
  { date: '2026-03-31', totalPresent: 624 },
  { date: '2026-04-01', totalPresent: 510 },
  { date: '2026-04-02', totalPresent: 400 },
  { date: '2026-04-03', totalPresent: 500 },
  { date: '2026-04-06', totalPresent: 200 },
  { date: '2026-04-07', totalPresent: 448 },
  { date: '2026-04-08', totalPresent: 592 },
  { date: '2026-04-09', totalPresent: 676 },
  { date: '2026-04-10', totalPresent: 544 },
  { date: '2026-04-13', totalPresent: 468 },
  { date: '2026-04-14', totalPresent: 632 },
  { date: '2026-04-15', totalPresent: 688 },
  { date: '2026-04-16', totalPresent: 596 },
  { date: '2026-04-17', totalPresent: 658 },
]

function hashNoise(seedStr) {
  let hash = 2166136261
  for (let i = 0; i < seedStr.length; i += 1) {
    hash ^= seedStr.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return ((hash >>> 0) / 4294967295) * 2 - 1 // -1 to 1
}

function distributePresentAcrossSections(date, targetTotal) {
  const baseRate = targetTotal / TOTAL_STRENGTH

  // Calculate raw section values with deterministic variation & bias
  const raw = SECTIONS.map((section) => {
    const noise = hashNoise(`${date}-${section.id}`) * 0.055
    const desiredRate = Math.min(0.98, Math.max(0.08, baseRate + section.bias + noise))
    return {
      section,
      present: Math.min(section.capacity, Math.max(0, Math.round(desiredRate * section.capacity))),
    }
  })

  // Adjust by ±1 step-by-step so the sum matches targetTotal strictly
  let currentTotal = raw.reduce((sum, item) => sum + item.present, 0)
  let guard = 0
  while (currentTotal !== targetTotal && guard < 2000) {
    const diff = targetTotal - currentTotal
    const idx = guard % raw.length
    if (diff > 0 && raw[idx].present < raw[idx].section.capacity) {
      raw[idx].present += 1
      currentTotal += 1
    } else if (diff < 0 && raw[idx].present > 0) {
      raw[idx].present -= 1
      currentTotal -= 1
    }
    guard += 1
  }

  return raw.map(({ section, present }) => ({
    sectionId: section.id,
    sectionName: section.name,
    department: section.department,
    capacity: section.capacity,
    present,
    absent: section.capacity - present,
    percentage: Number(((present / section.capacity) * 100).toFixed(1)),
  }))
}

export const DAILY_HEADCOUNT_RECORDS = DAILY_TOTAL_TARGETS.map((entry, idx) => {
  const prevTotal = idx > 0 ? DAILY_TOTAL_TARGETS[idx - 1].totalPresent : entry.totalPresent
  const sections = distributePresentAcrossSections(entry.date, entry.totalPresent)
  const totalPresent = sections.reduce((sum, s) => sum + s.present, 0)
  const totalAbsent = TOTAL_STRENGTH - totalPresent
  const delta = totalPresent - prevTotal
  const deltaPercentage = Number(((delta / TOTAL_STRENGTH) * 100).toFixed(1))

  return {
    date: entry.date,
    totalStrength: TOTAL_STRENGTH,
    totalPresent,
    totalAbsent,
    percentage: Number(((totalPresent / TOTAL_STRENGTH) * 100).toFixed(1)),
    delta,
    deltaPercentage,
    isFirstDay: idx === 0,
    sections,
    isSimulated: true,
  }
})
