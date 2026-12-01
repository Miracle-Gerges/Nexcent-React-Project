import { Leaf, Instagram, Linkedin, Facebook, ArrowRight } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <a className="brand brand-light" href="#home"><span className="brand-mark"><Leaf size={22}/></span><span>Nexcent</span></a>
          <p>Bringing people together, one community at a time.</p>
          <div className="socials"><a href="#footer" aria-label="Instagram"><Instagram size={18}/></a><a href="#footer" aria-label="LinkedIn"><Linkedin size={18}/></a><a href="#footer" aria-label="Facebook"><Facebook size={18}/></a></div>
        </div>
        <div className="footer-links"><h4>Explore</h4><a href="#home">Home</a><a href="#features">Features</a><a href="#community">Community</a><a href="#blog">Blog</a></div>
        <div className="footer-links"><h4>Company</h4><a href="#footer">About us</a><a href="#footer">Careers</a><a href="#footer">Contact</a><a href="#footer">Help centre</a></div>
        <div className="footer-newsletter"><h4>Stay in the loop</h4><p>Get thoughtful ideas for your community.</p><form onSubmit={e => { e.preventDefault(); alert('Thanks for subscribing!') }}><input type="email" placeholder="Your email address" aria-label="Your email address" required/><button aria-label="Subscribe"><ArrowRight size={18}/></button></form></div>
      </div>
      <div className="container footer-bottom"><span>© 2026 Nexcent. All rights reserved.</span><span>Designed to grow together <b>✦</b></span></div>
    </footer>
  )
}
