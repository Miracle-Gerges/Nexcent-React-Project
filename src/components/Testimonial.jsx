import { Quote, ArrowLeft, ArrowRight } from 'lucide-react'

export default function Testimonial() {
  return (
    <section className="testimonial section">
      <div className="container testimonial-inner">
        <div className="quote-mark"><Quote size={34} /></div>
        <div className="testimonial-content">
          <p className="quote-text">“Nexcent helped us bring our people closer. Our events feel more connected, our members are more engaged, and our community has a place to grow.”</p>
          <div className="quote-author"><strong>Olivia Rhye</strong><span>Community Manager</span></div>
          <div className="quote-bottom"><div className="avatar-stack"><i>O</i><i>M</i><i>A</i><i>+</i></div><span>People-first communities</span><div className="quote-arrows"><button aria-label="Previous testimonial"><ArrowLeft size={17}/></button><button aria-label="Next testimonial"><ArrowRight size={17}/></button></div></div>
        </div>
      </div>
    </section>
  )
}
