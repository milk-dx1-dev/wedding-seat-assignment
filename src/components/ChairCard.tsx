import { clsx } from 'clsx'
import type { Chair, Guest } from '../types/wedding'
import { fullName } from '../utils/search'

interface ChairCardProps {
  chair: Chair
  guest?: Guest
  highlighted?: boolean
}

export const ChairCard = ({ chair, guest, highlighted }: ChairCardProps) => (
  <article id={`chair-${chair.id}`} className={clsx('chair-card', highlighted && 'chair-highlight')}>
    <strong>{chair.label}</strong>
    <span>{guest ? fullName(guest) : 'ว่าง'}</span>
  </article>
)
