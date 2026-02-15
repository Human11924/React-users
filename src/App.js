import logo from './logo.svg';
import './App.css';
import { Navigate, Routes, Route } from "react-router-dom";
import UserPage from './pages/UserPage';
import UserDetails from './pages/UserDetails';


function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/users" replace />} />
      <Route path="/users" element={<UserPage />} />
      <Route path="/users/:id" element={<UserDetails />}/>
    </Routes>
  );
}

export default App;
