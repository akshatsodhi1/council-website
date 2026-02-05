import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Crescendo from './pages/Crescendo'
import Portal from './pages/Portal'
import Admin from './pages/Admin'

function App() {
    return (
        <div className="app-container">
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/crescendo" element={<Crescendo />} />
                <Route path="/portal/*" element={<Portal />} />
                <Route path="/admin" element={<Admin />} />
            </Routes>
        </div>
    )
}

export default App
