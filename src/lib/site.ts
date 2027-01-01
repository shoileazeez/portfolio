export const DEFAULT_BOOKING_URL = 'https://cal.com/abdul-azeez-shoile-9glclg/hade-agency'

export function bookingUrlFor(info?: { booking_url?: string | null } | null) {
  return info?.booking_url || DEFAULT_BOOKING_URL
}
