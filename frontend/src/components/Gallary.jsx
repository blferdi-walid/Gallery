import { useState, useEffect } from "react";
import Header from "./Header";
import Card from "./Card";
import ImagesDB from "../../Images/ImagesDB";

export default function Gallery(){    
  const [images, setImages] = useState([]);

  useEffect(() => { 
    setImages(ImagesDB.map(img => ({ ...img, checked: false }))); 
  }, []);

  // Function to get checked card IDs
  const getCheckedCardIds = () => {
    return images.filter(img => img.checked).map(img => img.ImageID);
  };

  // Function to delete selected cards
  const deleteSelectedCards = () => {
    const checkedIds = getCheckedCardIds();
    if (checkedIds.length === 0) {
      alert("No cards selected for deletion");
      return;
    }
    
    setImages(prevImages => prevImages.filter(img => !img.checked));
    alert(`Deleted cards: ${checkedIds.join(', ')}`);
  };

  return(
    <div id="Gallery" className="transition-all ease-in duration-[0.3s] p-7 pl-7 w-[calc(100%-120px)] h-[100%] absolute bottom-0 right-0 bg-white">
        <Header 
          selectedCardIds={getCheckedCardIds()} 
          onDeleteSelected={deleteSelectedCards}
        />
        <div id="GalleryContent" className="overflow-auto grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-6 grid pl-7 pr-7 pt-3 pb-3 w-full h-[calc(100%-88px)] bg-white">
          <Card images={images} setImages={setImages} />            
        </div>
    </div>
  )
}