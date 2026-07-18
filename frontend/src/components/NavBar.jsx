export default function Navbar(){
    const isLoggedIn = localStorage.getItem("loggedIn");
  return(
    <div className="w-[120px] h-full  bg-[#162556] flex flex-col items-center ">
      <div className="border-b-2 border-gray-700 w-full h-[70px] flex items-center justify-center"><a id="login" href="/Login"> {!isLoggedIn ?  'Log in' :  'Log Out'}</a></div>
      <div className="flex flex-col  w-full mt-[60px]">
        <a  className="flex justify-center items-center mt-[20px] transition-all duration-300 ease-in hover:bg-gray-400 w-full h-[60px]"href="/Gallary">Gallary</a>
        <a className="flex justify-center items-center mt-[20px] transition-all duration-300 ease-in hover:bg-gray-400 w-full h-[60px]" href="/Favorites">❤️ Favorites</a>
        <a  className="flex justify-center items-center mt-[20px] transition-all duration-300 ease-in hover:bg-gray-400 w-full h-[60px]" href="/Collections">📁 Collections</a>
      </div>
    </div>
  )
}