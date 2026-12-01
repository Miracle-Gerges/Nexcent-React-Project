import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Clients from './components/Clients.jsx'
import Community from './components/Community.jsx'
import Feature from './components/Feature.jsx'
import Statistics from './components/Statistics.jsx'
import Testimonial from './components/Testimonial.jsx'
import Blog from './components/Blog.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Clients />
        <Community />
        <Feature />
        <Statistics />
        <Testimonial />
        <Blog />
      </main>
      <Footer />
    </>
  )
}
