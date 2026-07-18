import Navbar from "./NavBar"
import Header from "./Header"
import Gallary from "./Gallary"
import Favorites from "./Favorites"
import LogIn from "./login"
import { Route, Routes } from "react-router-dom"

export default function Home(){
  return(
    <div className="w-full h-full" >
      <Navbar/>
      <Routes>
        <Route path="/" element={<LogIn/>} />
        <Route path="/Gallary" element={<Gallary/>} /> 
        <Route path="/Favorites" element={<Favorites/>} /> 
        <Route path="/Login" element={<LogIn/>} />
      </Routes>
    </div>
  )
}