import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import './App.css'
import FloatingElements from './components/FloatingElements'
import Home from './pages/Home'
import Why from './pages/Why'
import Note from './pages/Note'
import Admire from './pages/Admire'
import About from './pages/About'
import Wish from './pages/Wish'
import ThankYou from './pages/ThankYou'

function App() {
  const location = useLocation()

  return (
    <div className="app-shell">
      <FloatingElements />
      <AnimatePresence mode="wait" initial={false}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/why" element={<Why />} />
          <Route path="/note" element={<Note />} />
          <Route path="/admire" element={<Admire />} />
          <Route path="/about" element={<About />} />
          <Route path="/wish" element={<Wish />} />
          <Route path="/thankyou" element={<ThankYou />} />
        </Routes>
      </AnimatePresence>
    </div>
  )
}

export default App
