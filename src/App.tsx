import { createContext, useEffect, useState, type SetStateAction } from "react";
import "./App.css";
import type { userProperties } from "./model/UserRegistry";
import { BrowserRouter, Navigate, Route, Router, Routes } from "react-router-dom";
import LoginPage from "./screens/LoginPage/LoginPage";
import SignUpPage from "./screens/SignUpPage/SignUpPage";
import Navbar from "./component/Navbar/Navbar";
import HomePage from "./screens/HomePage/HomePage";
import CinemaListingPage from "./screens/CinemaListingPage/CinemaListingPage";
import ProfilePage from "./screens/ProfilePage/ProfilePage";
import MovieDetailsPage from "./screens/MovieDetailsPage/MovieDetailsPage";
import BookingPage from "./screens/BookingPage/BookingPage";
import BookingConfirmationPage from "./screens/BookingConfirmationPage/BookingConfirmationPage";
import "keen-slider/keen-slider.min.css";


export type CurrentUserContextType = {
  auth : AuthStateType
  setAuth: React.Dispatch<SetStateAction<AuthStateType>>,
}

type AuthStateType = {
  isLoggedIn : boolean,
  currentUser : userProperties
}

export const CurrentUserContext = createContext<CurrentUserContextType>({auth : {
    isLoggedIn:false , 
    currentUser:{
                  id:'',
                  name:'',
                  email:'',
                  password:'',
                  bookings:[] 
                }}, 
    setAuth:()=>{}});

const App = () => {
  const [loading,setLoading] = useState<boolean>(true)
  const [auth,setAuth] = useState<AuthStateType>({isLoggedIn:false , 
    currentUser:{
                  id:'',
                  name:'',
                  email:'',
                  password:'',
                  bookings:[] 
                }}) 
  
  useEffect(()=>{
    async function loadLoginStatus(){
      try{
        const lastAuthStatus= await localStorage.getItem('auth');
        if(lastAuthStatus){
          setAuth(JSON.parse(lastAuthStatus))
        }
      }
      catch{
        alert('Unable to fetch last login state')
      }
      setLoading(false);
    }

    loadLoginStatus();
  },[])


  useEffect(() => {
    if(loading) return;
    const saveLoginStatus= async () => {
        try {
            await localStorage.setItem('auth', JSON.stringify(auth));
        } catch (error) {
            alert('Failed to save user data !');
        }
    };
    saveLoginStatus();
}, [auth]); 
  

return (
  <CurrentUserContext.Provider value={{ auth, setAuth }}>
    <div className="app-layout">
      <BrowserRouter>
        {auth.isLoggedIn && <Navbar />}
        <Routes>
          
          {!auth.isLoggedIn && (
            <>
              <Route path="/login" element={<LoginPage/>} />
              <Route path="/signup" element={<SignUpPage />} />
              <Route path="*" element={<Navigate to="/login" replace />} />
            </>
          )}

          
          {auth.isLoggedIn && (
            <>
              <Route path="/home" element={<HomePage />} />
              <Route path="/shows" element={<CinemaListingPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/movie-details/:id" element={<MovieDetailsPage />} />
              <Route path="/booking/:showId" element={<BookingPage />} />
              <Route path="/booking-confirmation" element={<BookingConfirmationPage />} />
              <Route path="*" element={<Navigate to="/home" replace />} />
            </>
          )}
        </Routes>
      </BrowserRouter>
    </div>
  </CurrentUserContext.Provider>
  )
};

export default App;
