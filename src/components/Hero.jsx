import { ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">COMMUNITY • CONNECTION • GROWTH</span>
          <h1>Lessons and insights <span>for your community.</span></h1>
          <p>Discover a simpler way to bring people together, nurture meaningful connections, and help your community thrive.</p>
          <a className="button" href="#community">Explore more <ArrowRight size={17} /></a>
          <div className="hero-note"><span className="note-dot" /> Made for people who grow together</div>
        </div>
        <div className="hero-art">
          <div className="art-orbit orbit-one"></div>
          <div className="art-orbit orbit-two"></div>
          <div className="hero-blob">
            <div className="person person-one"><span className="person-head"></span><span className="person-body"></span></div>
            <div className="person person-two"><span className="person-head"></span><span className="person-body"></span></div>
            <div className="person person-three"><span className="person-head"></span><span className="person-body"></span></div>
            <div className="plant"><i></i><i></i><i></i><b></b></div>
            <div className="sun-shape"></div>
            <div className="floating-card"><span>✦</span><div><b>Growing together</b><small>One community at a time</small></div></div>
          </div>
        </div>
      </div>
      <div className="hero-dots"><i></i><i></i><i></i></div>
    </section>
  )
}
