import FavoriteCard from "./FavoriteCard";

import Header from "./Header";
export default function Gallary(){    


  return(


    <div  id="Favorite" className="transition-all ease-in duration-[0.3s]  pr-7  pl-7 w-[calc(100%-120px)] h-full absolute bottom-0 right-0 bg-white">
      <Header/>
        <div id="FavoriteContent" className=" overflow-auto  grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-6 grid pl-3 pr-3 pt-3 pb-3 w-full h-[calc(100%-60px] bg-white ">
          <FavoriteCard/>            
        </div>
    </div>
  )
}