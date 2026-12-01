import { Users, Building2, Handshake } from 'lucide-react'

const cards = [
  { Icon: Users, title: 'Membership Organisations', text: 'Build a welcoming space where every member feels seen, supported, and connected.' },
  { Icon: Building2, title: 'National Associations', text: 'Bring local groups together with tools that make collaboration feel effortless.' },
  { Icon: Handshake, title: 'Clubs And Groups', text: 'Create shared experiences and turn small moments into lasting relationships.' }
]

export default function Community() {
  return (
    <section className="community section" id="community">
      <div className="container">
        <div className="section-heading centered">
          <h2>Manage your entire community <span>in one place</span></h2>
          <p>Who is Nexcent designed for?</p>
        </div>
        <div className="community-grid">
          {cards.map(({ Icon, title, text }, index) => (
            <article className={`community-card card-${index + 1}`} key={title}>
              <div className="icon-tile"><Icon size={29} /></div>
              <h3>{title}</h3>
              <p>{text}</p>
              <a href="#features" aria-label={`Learn more about ${title}`}>Learn more <span>↗</span></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
