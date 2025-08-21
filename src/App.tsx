import { useEffect } from 'react'
import './App.css'
import AOS from 'aos';
import 'aos/dist/aos.css';
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './components/Hero'

function App() {

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <div className='flex flex-col min-h-screen bg-gray-900 text-white'>
      <Navbar />
      <Hero />
      <Footer />
    </div>
  )
}

export default App
