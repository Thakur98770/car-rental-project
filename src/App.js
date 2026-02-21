import logo from './logo.svg';
import './App.css';
import Topbar from './Components/Topbar';
import Navbar from './Components/Navbar';
import Home from './Pages/Home';
import Shop from './Pages/Shop';
import About from './Pages/About';
import Contact from './Pages/Contact';
import {Routes,Route} from "react-router-dom";
import Ourservices from './Pages/Ourservices';



function App() {
  return (
    <>
    <Topbar/>
    <Navbar/>
    <Routes>
     <Route path='/' element={<Home/>}/>
     <Route path='shop' element={<Shop/>}/>
     <Route path='/about' element={<About/>}/>
     <Route path='/contact' element={<Contact/>}/>
     <Route path='/our services' element={<Ourservices/>}/>
    

    </Routes>
    
    </>
  );
}

export default App;
