export type TableSide = 'L' | 'R'

export interface Guest {
  id: string
  firstName: string
  lastName: string
}

export interface Chair {
  id: string
  tableId: string
  side: TableSide
  position: number
  label: string
  guestId?: string
}

export interface LongTable {
  id: string
  name: string
  order: number
}

export interface WeddingData {
  guests: Guest[]
  chairs: Chair[]
  tables: LongTable[]
}

export interface SeatAssignment {
  guest: Guest
  chair: Chair
  table: LongTable
}
