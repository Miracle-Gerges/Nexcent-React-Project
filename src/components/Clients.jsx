import { Aperture, Hexagon, Layers3, CircleDot, Command, Orbit } from 'lucide-react'

const logos = [Aperture, Hexagon, Layers3, CircleDot, Command, Orbit]

export default function Clients() {
  return (
    <section className="clients section" aria-label="Our clients">
      <div className="container">
        <div className="section-heading centered">
          <h2>Our <span>Clients</span></h2>
          <p>Trusted by teams who believe in the power of community.</p>
        </div>
        <div className="client-logos">
          {logos.map((Icon, index) => <div className="client-logo" key={index}><Icon size={34} strokeWidth={1.8} /><span>{['Orbitly','Hexa','Layers','Circle','Command','Nexa'][index]}</span></div>)}
        </div>
      </div>
    </section>
  )
}
