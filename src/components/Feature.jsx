import { ArrowUpRight, Check } from 'lucide-react'

export default function Feature() {
  return (
    <section className="feature section" id="features">
      <div className="container feature-grid">
        <div className="feature-visual">
          <div className="feature-frame">
            <div className="frame-top"><span></span><span></span><span></span></div>
            <div className="frame-content">
              <div className="frame-sidebar"><i></i><i></i><i></i><i></i></div>
              <div className="frame-main">
                <div className="frame-heading"></div>
                <div className="frame-stat-row"><b></b><b></b><b></b></div>
                <div className="frame-chart"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
              </div>
            </div>
          </div>
          <div className="feature-sticker"><Check size={17} /> Community made simple</div>
        </div>
        <div className="feature-copy">
          <span className="eyebrow">A BETTER WAY TO CONNECT</span>
          <h2>Helping a local <span>business reinvent itself</span></h2>
          <p>Our platform gives community leaders the clarity and confidence to focus on what matters most: people. Spend less time coordinating and more time creating meaningful experiences.</p>
          <a className="button" href="#statistics">Discover the difference <ArrowUpRight size={17} /></a>
        </div>
      </div>
    </section>
  )
}
