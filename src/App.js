import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Farmer from './pages/Farmer';
import Student from './pages/Student';
import Service from './pages/Services';
import Training from './pages/Training';

function App() {
  return (
    <Router>
      <div className="font-teluguBody">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/farmer" element={<Farmer />} />
          <Route path="/student" element={<Student />} />
          <Route path="/services" element={<Service />} />
          <Route path="/training" element={<Training />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;