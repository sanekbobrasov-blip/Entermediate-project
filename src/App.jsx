import { BrowserRouter, Route, Routes, NavLink } from 'react-router-dom'
import { AboutPage } from './pages/AboutPage'
import { HomePage } from './pages/HomePage'

function App() {
  return (
    <BrowserRouter>
      <div className='page'>

        <header>
          <span>ЛОГОТИП</span>

          <NavLink to={'/'}>
            Home
          </NavLink>

          <NavLink to={'/about'}>
            About
          </NavLink>
        </header>

        <div className='content'>
          <Routes>
            <Route path='/' element={<HomePage />} />
            <Route path='/about' element={<AboutPage />} />
          </Routes>
        </div>

        <footer>
          <span>ЛОГОТИП</span>
        </footer>

      </div>
    </BrowserRouter>
  )
}

export default App