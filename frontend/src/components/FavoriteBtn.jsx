import { useEffect, useState,useContext } from 'react';
import { faHeart } from '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import ImagesDB from "../../Images/ImagesDB"; // Changed from Imgs to ImagesDB

import { imageIdContext } from "./Card";


export default function FavoriteBtn() { // Add imageId prop to identify which image
  const [isClicked, setIsClicked] = useState(false);
  const [images, setImages] = useState([]);
  const imageId = useContext(imageIdContext)
  

  useEffect(() => { 
    setImages(ImagesDB); // Changed from Imgs to ImagesDB
    
    // Get favorites from localStorage
    const storedFavorites = JSON.parse(localStorage.getItem('favoriteImages') || '[]');
    const isFavorite = storedFavorites.includes(imageId);
    setIsClicked(isFavorite);
    
    // Update images array with localStorage data
    const updatedImages = ImagesDB.map(img => ({ // Changed from Imgs to ImagesDB
      ...img,
      isFavorite: storedFavorites.includes(img.ImageID)
    }));
    setImages(updatedImages);
  }, [imageId]);

  const handleClick = () => {
    const newClickedState = !isClicked;
    setIsClicked(newClickedState);
    
    // Get current favorites from localStorage
    const storedFavorites = JSON.parse(localStorage.getItem('favoriteImages') || '[]');
    
    // Update localStorage
    if (newClickedState) {
      // Add to favorites
      if (!storedFavorites.includes(imageId)) {
        storedFavorites.push(imageId);
      }
    } else {
      // Remove from favorites
      const index = storedFavorites.indexOf(imageId);
      if (index > -1) {
        storedFavorites.splice(index, 1);
      }
    }
    
    // Save updated favorites to localStorage
    localStorage.setItem('favoriteImages', JSON.stringify(storedFavorites));
    
    // Dispatch custom event to notify other components
    window.dispatchEvent(new Event('favoritesUpdated'));
    
    // Create a new array with updated favorite status for the specific image
    const updatedImages = images.map((img) => {
      if (img.ImageID === imageId) {
        return { ...img, isFavorite: newClickedState };
      }
      return img;
    });
    
    setImages(updatedImages);
  }
  
  const className = isClicked ? 'text-red-600 cursor-pointer mr-1' : 'text-gray-500 cursor-pointer mr-1';
  
  return(
    <button id='FavBtn' onClick={handleClick}>    
      <FontAwesomeIcon className={className} icon={faHeart} />
    </button>
  );
}