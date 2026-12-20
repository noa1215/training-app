import { Routes, Route } from 'react-router-dom';
import AuthPage from './pages/AuthPage';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css'
import { useEffect } from 'react';
import Unauthorized from './pages/Unauthorized';

// import Login from './Login/Login.jsx'
import { connectSocket, onWorkoutFinished, onReceiveMessage } from './socket';

function Dashboard() {
  useEffect(() => {
    connectSocket();
    const offWorkout = onWorkoutFinished((n) => console.log('סיום אימון:', n));
    const offMessage = onReceiveMessage((m) => console.log('הודעה:', m));

    return () => {
      offWorkout();
      offMessage();
    };
  }, []);}


function App() {


  return (
    <>
      <Routes>
<Route path="/login" element={<AuthPage />} />      <Route path="/unauthorized" element={<Unauthorized />} />
      <Route element={<ProtectedRoute allowedRoles={['trainer']} />}>
        <Route path="/" element={<Dashboard />} />
      </Route>

    </Routes>
    </>
  )
}

export default App
