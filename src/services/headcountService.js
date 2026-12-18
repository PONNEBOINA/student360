import { DAILY_HEADCOUNT_RECORDS, SECTIONS, TOTAL_STRENGTH } from '../data/headcount'
import { formatCompactDate } from '../utils/calculations'

/**
 * Headcount data access layer.
 * Ready to swap for live campus attendance APIs (MongoDB / Google Sheets).
 */

export function getHeadcountMeta() {
  return {
    totalStrength: TOTAL_STRENGTH,
    sectionCount: SECTIONS.length,
    sections: [...SECTIONS],
  }
}

export function getDailyHeadcountTrend() {
  return DAILY_HEADCOUNT_RECORDS.map((record) => ({
    ...record,
    shortDate: formatCompactDate(record.date),
  }))
}

export function getHeadcountByDate(date) {
  if (!DAILY_HEADCOUNT_RECORDS.length) return null
  if (!date) return DAILY_HEADCOUNT_RECORDS[DAILY_HEADCOUNT_RECORDS.length - 1]
  return (
    DAILY_HEADCOUNT_RECORDS.find((record) => record.date === date) ||
    DAILY_HEADCOUNT_RECORDS[DAILY_HEADCOUNT_RECORDS.length - 1]
  )
}

export function getAvailableHeadcountDates() {
  return DAILY_HEADCOUNT_RECORDS.map((record) => record.date).reverse()
}
