import type { Chair, Guest, LongTable, SeatAssignment, WeddingData } from '../types/wedding'

const normalize = (value: string) => value.trim().toLocaleLowerCase('th-TH')

export const fullName = (guest: Guest) => `${guest.firstName} ${guest.lastName}`

export const findAssignment = (
  data: WeddingData,
  firstName: string,
  lastName: string,
): SeatAssignment | null => {
  const guest = data.guests.find(
    (item) => normalize(item.firstName) === normalize(firstName) && normalize(item.lastName) === normalize(lastName),
  )
  if (!guest) return null

  const chair = data.chairs.find((item) => item.guestId === guest.id)
  if (!chair) return null

  const table = data.tables.find((item) => item.id === chair.tableId)
  if (!table) return null

  return { guest, chair, table }
}

export const getGuestByChair = (chair: Chair, guests: Guest[]) =>
  chair.guestId ? guests.find((guest) => guest.id === chair.guestId) : undefined

export const sortedTables = (tables: LongTable[]) => [...tables].sort((a, b) => a.order - b.order)

export const sortedChairs = (chairs: Chair[]) => [...chairs].sort((a, b) => a.position - b.position)
