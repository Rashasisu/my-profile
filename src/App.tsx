import { useState } from 'react'
import { ProfileCard } from './components/profile-card'
import { SunIcon, MoonIcon } from './components/icons'
import './components/profile-card.css'
import './App.css'

function App() {
  const [isDark, setIsDark] = useState(false)

  const toggleTheme = () => {
    setIsDark(!isDark)
    document.documentElement.classList.toggle('dark')
  }

  return (
    <div className="app">
      <button className="theme-toggle" onClick={toggleTheme}>
        {isDark ? <SunIcon /> : <MoonIcon />}
      </button>
      <ProfileCard
        name="Mochamad Rasha Dwi Saputra"
        bio="Mahasiswa Ilmu Komputer yang suka alam"
        skills={['survival', 'healing', 'roaming', 'roblox','petarung','pejuang','mafia solawat']}
        avatarUrl="./cublak suweng.jpeg"
        githubUrl="https://github.com/Rashasisu"
      />
    </div>
  )
}

export default App
