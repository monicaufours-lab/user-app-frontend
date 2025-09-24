import logo from './logo.svg';
import './assets/css/style.css';
import { BrowserRouter, Routes, Route } from 'react-router';
import UserPage from '../src/pages/UserPage.js';
import { ToastContainer } from "react-toastify";   
import "react-toastify/dist/ReactToastify.css";  

function App() {
  return (
    <BrowserRouter>
        <ToastContainer
          position="top-right"
          autoClose={3000}     
          hideProgressBar={true}
          newestOnTop={true}
          closeOnClick
          pauseOnHover
          draggable
          theme="colored"
      />
      <Routes>
        <Route exact path='/' element={<UserPage/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
