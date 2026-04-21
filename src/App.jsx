import './App.css'
import Header from './components/Header'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Browse from './pages/Browse'
import Library from './pages/Library'
import Account from './pages/Account'
import Demo from './pages/Demo'
import Player from './pages/Player'
function App() {
  return (
    <>
      <Header />

      <main className="pt-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/library" element={<Library />} />
          <Route path="/account" element={<Account />} />
          <Route path="/demo" element={<Player />} />
        </Routes>
      </main>
    </>
  )
}

export default App
