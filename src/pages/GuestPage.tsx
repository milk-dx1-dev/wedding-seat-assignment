import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import confetti from 'canvas-confetti'
import { AlertCircle, Heart, Search, Sparkles, X } from 'lucide-react'
import type { SeatAssignment, WeddingData } from '../types/wedding'
import { findAssignment, fullName } from '../utils/search'
import { GlassCard } from '../components/GlassCard'
import { WeddingLayout } from '../components/WeddingLayout'

interface GuestPageProps {
  data: WeddingData
}

export const GuestPage = ({ data }: GuestPageProps) => {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [assignment, setAssignment] = useState<SeatAssignment | null>(null)
  const [notFound, setNotFound] = useState(false)

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const result = findAssignment(data, firstName, lastName)
    setAssignment(result)
    setNotFound(!result)
    if (result) {
      confetti({ particleCount: 130, spread: 75, origin: { y: 0.35 }, colors: ['#62d6ed', '#ffffff', '#2f8edb'] })
    }
  }

  useEffect(() => {
    if (!assignment) return
    window.setTimeout(() => {
      document.getElementById(`chair-${assignment.chair.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' })
    }, 250)
  }, [assignment])

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-6 sm:px-6 lg:px-8">
      <nav className="flex items-center justify-between">
        <div className="flex items-center gap-2 font-serif text-lg text-white">
          <Heart className="text-ocean-accent" size={20} fill="currentColor" />
          Pakwan and Kantawat
        </div>
      </nav>

      <section className="grid min-h-[82vh] items-center gap-8 lg:grid-cols-[1.05fr_.95fr]">
        <div className="wedding-hero-copy fade-in">
          <p className="wedding-kicker">
            <Sparkles size={16} className="text-ocean-accent" />
            ยินดีต้อนรับสู่งานแต่งงานของเรา
          </p>
          <h1 className="couple-script">
            Pakwan & Kantawat
          </h1>
          <p className="wedding-date" aria-label="วันแต่งงาน 12 ธันวาคม 2569">
            12 ธันวาคม 2569
          </p>
        </div>

        <GlassCard className="fade-in p-5 sm:p-7">
          <form onSubmit={submit} className="space-y-5">
            <div>
              <label htmlFor="firstName">ชื่อ</label>
              <input id="firstName" value={firstName} onChange={(event) => setFirstName(event.target.value)} required placeholder="เช่น กันตวัฒน์" />
            </div>
            <div>
              <label htmlFor="lastName">นามสกุล</label>
              <input id="lastName" value={lastName} onChange={(event) => setLastName(event.target.value)} required placeholder="เช่น อารยะ" />
            </div>
            <button className="primary-button" type="submit">
              <Search size={20} />
              ค้นหาที่นั่งของฉัน
            </button>
          </form>

        </GlassCard>
      </section>

      {assignment && (
        <GlassCard className="result-card border-ocean-accent/50 p-6 text-center">
          <p className="text-blue-100">ยินดีต้อนรับ</p>
          <h2 className="font-serif text-4xl text-white">{fullName(assignment.guest)}</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="seat-pill">โต๊ะ : {assignment.table.name}</div>
            <div className="seat-pill">เก้าอี้ : {assignment.chair.label}</div>
          </div>
        </GlassCard>
      )}

      {notFound && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#03152a]/70 px-4 backdrop-blur-sm" role="presentation">
          <GlassCard className="fade-in relative w-full max-w-md border-ocean-accent/50 p-7 text-center" role="alert" aria-live="assertive">
            <button
              type="button"
              className="icon-button absolute right-3 top-3 !min-h-10 !min-w-10"
              onClick={() => setNotFound(false)}
              aria-label="ปิดข้อความแจ้งเตือน"
              title="ปิดข้อความแจ้งเตือน"
            >
              <X size={18} />
            </button>
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-ocean-accent/60 bg-ocean-accent/15 text-ocean-accent">
              <AlertCircle size={30} />
            </div>
            <h2 className="mt-5 font-serif text-3xl text-white">ไม่พบข้อมูล</h2>
            <p className="mt-3 text-blue-100">ขออภัย ไม่พบข้อมูลของคุณ</p>
            <p className="mt-1 text-sm text-blue-100/80">กรุณาติดต่อโต๊ะลงทะเบียน</p>
            <button type="button" className="ocean-button mt-6" onClick={() => setNotFound(false)}>
              ลองค้นหาอีกครั้ง
            </button>
          </GlassCard>
        </div>
      )}

      {(assignment || notFound) && <WeddingLayout data={data} highlightedChairId={assignment?.chair.id} />}
    </main>
  )
}
