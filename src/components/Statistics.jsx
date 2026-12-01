import { Users, CalendarDays, MessageCircle, Wallet } from 'lucide-react'

const stats = [
  { Icon: Users, number: '2,245,341', label: 'Members' },
  { Icon: CalendarDays, number: '46,328', label: 'Events organised' },
  { Icon: MessageCircle, number: '828,867', label: 'Community connections' },
  { Icon: Wallet, number: '1,926,436', label: 'Resources shared' }
]

export default function Statistics() {
  return (
    <section className="statistics section" id="statistics">
      <div className="container stats-grid">
        <div className="stats-intro">
          <span className="eyebrow">OUR IMPACT IN NUMBERS</span>
          <h2>Helping communities <span>grow stronger.</span></h2>
          <p>Small connections make a big difference. Here's what happens when people come together.</p>
        </div>
        <div className="stats-list">
          {stats.map(({ Icon, number, label }) => (
            <div className="stat-item" key={label}>
              <div className="stat-icon"><Icon size={25} /></div>
              <div><strong>{number}</strong><span>{label}</span></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
