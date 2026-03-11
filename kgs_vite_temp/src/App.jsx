import { ThemeProvider } from './context/ThemeContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Introduction from './components/Introduction'
import Services from './components/Services'
import Contact from './components/Contact'
import './index.css'

function App() {
  return (
    <ThemeProvider>
      <div style={{ background: 'var(--bg-base)', minHeight: '100vh', transition: 'background-color 0.3s ease' }}>
        <Navbar />
        <Hero />
        <Introduction />
        <Services />
        <Contact />
      </div>
    </ThemeProvider>
  )
}

export default App
