import About from './pages/About'
import Contact from './pages/Contact'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './index.css';
import DataMhs from './pages/Dtmhs';
import Body from './pages/Body.tsx';



function App() {
  return (
    
    <> 
      <Router>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/About">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/data-mhs">Data Mahasiswa</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Body/>} />
          <Route path="/about" element={<About/>} />
          <Route path="/contact" element={ <Contact/>} />
          <Route path="/data-mhs" element={<DataMhs />} />
        </Routes>
      </Router>
    
  

  

      
    </>
  );
}

export default App;

