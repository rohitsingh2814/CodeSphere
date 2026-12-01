
import axios from 'axios';
import './index.css';
import { Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import Auth from './pages/Auth';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { setUserData } from './redux/userSlice';


export const serverUrl="http://localhost:8000/";




const App = () => {
  const dispatch=useDispatch()
  useEffect(()=>{
    const getUser= async()=>{
      try{
        const result= await axios.get(serverUrl+"api/user/current-user",{
          withCredentials:true
        })
        dispatch(setUserData(result.data));

      }catch(error){
         console.error(error);
         dispatch(setUserData(null));
      }
    }
    getUser();
},[])
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/auth" element={<Auth />} />
    </Routes>
  );
};

export default App;