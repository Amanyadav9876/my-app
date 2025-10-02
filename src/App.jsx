import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Cards from './components/Cards.jsx'
import Login from './pages/login.jsx'
import KittyParty from './pages/KittyParty.jsx'
import Profile from './pages/Profile.jsx'
import FinalisePage from './pages/finalisePage.jsx'
const App = () => {
  const [route, setRoute] = useState(window.location.hash || '#/')

  useEffect(() => {
    const onHash = () => setRoute(window.location.hash || '#/')
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  return (
    <div>
      <Navbar />
      {route === '#/login' ? <Login /> : route === '#/kittyparty' ? <KittyParty /> : route === '#/profile' ? <Profile />:route==='#/party'?<FinalisePage/> : <Cards />}
    </div>
  )
}

export default App
