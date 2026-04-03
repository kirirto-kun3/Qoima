import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Cases from './components/Cases'
import Clients from './components/Clients'
import Team from './components/Team'
import Footer from './components/Footer'
import './App.css'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Cases />
        <Clients />
        <Team />
      </main>
      <Footer />
    </>
  )
}
