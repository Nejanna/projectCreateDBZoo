import { BrowserRouter, Routes, Route } from 'react-router-dom';
import VisitorPage from './pages/VisitorPage';
import HomePage from './pages/HomePage';
import AnimalsPage from './pages/AnimalsPage';
import EmployeersPage from './pages/EmployeersPage';
import EventsPage from './pages/EventsPage';

import Header from './components/Header';
function App() {
  return (
    <BrowserRouter>
     <Header />
      <Routes>
      <Route path="/" element={<HomePage />} />
        <Route path="/visitor" element={<VisitorPage />} />
        <Route path="/animals" element={<AnimalsPage />} />
        <Route path="/employeers" element={<EmployeersPage />} />
        <Route path="/events" element={<EventsPage />} />
        
      </Routes>
    </BrowserRouter>
    
  );
}

export default App
