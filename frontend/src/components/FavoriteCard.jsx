import { useState, useEffect } from "react";
import ImagesDB from "../../Images/ImagesDB"; // Import the main images database
import FavoriteBtn from "./FavoriteBtn";

const FavoriteCard = () => {
  const [favImages, setFavImages] = useState([]); // Better naming convention

  useEffect(() => { 
    const storedFavorites = JSON.parse(localStorage.getItem('favoriteImages') || '[]');
    // Filter from the main ImagesDB using the stored favorite IDs
    const favoriteImages = ImagesDB.filter(img => storedFavorites.includes(img.ImageID));
    setFavImages(favoriteImages);
    
    const handleStorageChange = () => {
      const updatedFavorites = JSON.parse(localStorage.getItem('favoriteImages') || '[]');
      // Filter from the main ImagesDB using the updated favorite IDs
      const updatedFavoriteImages = ImagesDB.filter(img => updatedFavorites.includes(img.ImageID));
      setFavImages(updatedFavoriteImages);
    };
    
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('favoritesUpdated', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('favoritesUpdated', handleStorageChange);
    };
  }, []);

  return (
    <>
      {favImages.length === 0 ? (
        <div className="text-center text-gray-500 py-8">
          No favorite images yet. Add some favorites!
        </div>
      ) : (
        favImages.map((img) => ( 
          <div key={img.ImageID} className="ImgCard border-1 border-solid border-gray-300 w-[200px] h-[180px] flex flex-col">
            <img className="h-4/5 object-cover" src={img.ImageUrl} alt={img.ImageName || "Favorite image"} />
            <div className="h-1/5 flex">
              <p className="h-full w-full text-black text-[14px] flex justify-center items-center">
                {img.ImageName || "Name Of Image"}
              </p>
              <FavoriteBtn imageId={img.ImageID} />
            </div>
          </div>
        ))
      )}
    </>
  );
};

export default FavoriteCard;