import { useState } from 'react';

import Home from './pages/Home/Home';
import Footer from './components/Footer/Footer';
import {Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Cart from './pages/Cart/Cart';
import LoginPopup from './components/LoginPopup/LoginPopup';


function App()  {
  const [showLogin, setShowLogin] = useState(false);
  return (
    <>
    {showLogin && <LoginPopup setShowLogin={setShowLogin}/>}
    <div className='app'>
       
        <Navbar setShowLogin ={setShowLogin} />
       
      <Routes className="routes">
        <Route path="/" element={<Home/>}/>
        <Route path="/cart" element={<Cart/>}/>
       
     </Routes>
          <Footer/>
    </div>
    </>
  );
}

export default App;
