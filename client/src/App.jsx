import { Routes, Route } from 'react-router-dom'

import Layout from './components/layout/Layout'

import Dashboard from './pages/Dashboard'
import Leads from './pages/Leads'
import Pipeline from './pages/Pipeline'
import Communications from './pages/Communications'
import Performance from './pages/Performance'
import Reports from './pages/Reports'

function App() {
  return (
    <Layout>
      <Routes>
        <Route path='/' element={<Dashboard />} />
        <Route path='/leads' element={<Leads />} />
        <Route path='/pipeline' element={<Pipeline />} />
        <Route path='/communications' element={<Communications />} />
        <Route path='/performance' element={<Performance />} />
        <Route path='/reports' element={<Reports />} />
      </Routes>
    </Layout>
  )
}

export default App