import { createContext } from "react";
import FavoriteBtn from "./FavoriteBtn";

export const imageIdContext = createContext();

const Card = ({ images, setImages }) => {
  
  const handleCheckChange = (event, imageId) => {
    const valueOfCheckBox = event.target.checked; 
    
    setImages(prevImages => 
      prevImages.map(item => 
        item.ImageID === imageId 
          ? { ...item, checked: valueOfCheckBox }
          : item
      )
    );
    
    // Optional: Show which image was checked/unchecked
    console.log(`Image ${imageId} is now ${valueOfCheckBox ? 'checked' : 'unchecked'}`);
  }

  return (
    <>
      {images.map((img) => ( 
        <div key={img.ImageID} className="ImgCard border-1 border-solid border-gray-300 w-[200px] h-[180px] flex flex-col relative">
          <img className="h-4/5 object-cover" src={img.ImageUrl} alt={img.alt} />
          <input
            type="checkbox"
            id={`checkbox-${img.ImageID}`}
            className="appearance-none bg-white border-2 border-gray-400 rounded h-5 w-5 absolute top-1 right-1 checked:bg-[#162556] checked:border-gray-400 checked:after:content-['✓'] checked:after:text-white checked:after:text-xs checked:after:flex checked:after:justify-center checked:after:items-center checked:after:h-full checked:after:w-full"
            checked={img.checked || false}
            onChange={(e) => handleCheckChange(e, img.ImageID)}
          />
          <div className="h-1/5 flex">
            <p className="h-full w-full text-black text-[14px] flex justify-center items-center">
              Name Of Image 
            </p>
            <imageIdContext.Provider value={img.ImageID}>
              <FavoriteBtn />
            </imageIdContext.Provider>
          </div>
        </div>
      ))}
    </>
  );
};

export default Card;