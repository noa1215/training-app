import { Routes, Route } from 'react-router-dom';
import AuthPage from './pages/AuthPage';
import './App.css'

function App() {


  return (
    <>
      <Routes>
      <Route path="/login" element={<AuthPage />} />
      <Route path="/" element={<h1>דף הבית (בקרוב)</h1>} />
    </Routes>
    </>
  )
}

export default App
