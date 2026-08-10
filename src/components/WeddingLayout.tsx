import { Crown } from 'lucide-react'
import type { WeddingData } from '../types/wedding'
import { getGuestByChair, sortedChairs, sortedTables } from '../utils/search'
import { ChairCard } from './ChairCard'

interface WeddingLayoutProps {
  data: WeddingData
  highlightedChairId?: string
}

export const WeddingLayout = ({ data, highlightedChairId }: WeddingLayoutProps) => (
  <section className="layout-shell" aria-label="ผังที่นั่งงานแต่งงานทั้งหมด">
    <div className="stage">
      <Crown size={22} />
      <span>Stage</span>
    </div>

    <div className="tables-depth-layout">
      {sortedTables(data.tables).map((table) => {
        const tableChairs = data.chairs.filter((chair) => chair.tableId === table.id)
        const left = sortedChairs(tableChairs.filter((chair) => chair.side === 'L'))
        const right = sortedChairs(tableChairs.filter((chair) => chair.side === 'R'))

        return (
          <div className="long-table-block" key={table.id}>
            <div className="table-title">โต๊ะ {table.name}</div>
            <div className="long-table-inner">
              <div className="chair-column">
                {left.map((chair) => (
                  <ChairCard
                    key={chair.id}
                    chair={chair}
                    guest={getGuestByChair(chair, data.guests)}
                    highlighted={chair.id === highlightedChairId}
                  />
                ))}
              </div>
              <div className="table-top" />
              <div className="chair-column">
                {right.map((chair) => (
                  <ChairCard
                    key={chair.id}
                    chair={chair}
                    guest={getGuestByChair(chair, data.guests)}
                    highlighted={chair.id === highlightedChairId}
                  />
                ))}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  </section>
)
