import { Navigate, Route, Routes } from 'react-router-dom'
import { ClickBurst } from './components/ClickBurst'
import { Layout } from './components/Layout'
import { About } from './pages/About'
import { Home } from './pages/Home'
import { Projects } from './pages/Projects'

function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="projects" element={<Projects />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
      <ClickBurst />
    </>
  )
}

export default App
