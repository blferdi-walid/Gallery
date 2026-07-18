import { useState, useEffect } from "react"
import UploadImage from "./UploadImage"

export default function Header({ selectedCardIds = [], onDeleteSelected }){
  
  // ✅ Load from localStorage on component mount
  const [showUpload, setShowUpload] = useState(() => {
    const saved = localStorage.getItem('showUpload');
    return saved ? JSON.parse(saved) : false;
  });

  // ✅ Save search term to localStorage
  const [searchTerm, setSearchTerm] = useState(() => {
    return localStorage.getItem('searchTerm') || '';
  });

  // ✅ Save deleted cards history to localStorage
  const [deletedHistory, setDeletedHistory] = useState(() => {
    const saved = localStorage.getItem('deletedHistory');
    return saved ? JSON.parse(saved) : [];
  });

  // ✅ Save to localStorage when state changes
  useEffect(() => {
    localStorage.setItem('showUpload', JSON.stringify(showUpload));
  }, [showUpload]);

  useEffect(() => {
    localStorage.setItem('searchTerm', searchTerm);
  }, [searchTerm]);

  useEffect(() => {
    localStorage.setItem('deletedHistory', JSON.stringify(deletedHistory));
  }, [deletedHistory]);

  // ✅ Save selected cards to localStorage
  useEffect(() => {
    localStorage.setItem('selectedCardIds', JSON.stringify(selectedCardIds));
  }, [selectedCardIds]);

  const handleDeleteBtn = () => {
    if (selectedCardIds.length > 0) {
      // ✅ Save deletion to history
      const deletionRecord = {
        ids: selectedCardIds,
        timestamp: new Date().toISOString(),
        count: selectedCardIds.length
      };
      
      setDeletedHistory(prev => [deletionRecord, ...prev.slice(0, 9)]); // Keep last 10 deletions
      
      if (onDeleteSelected) {
        onDeleteSelected();
      }
      
      // ✅ Show success message with localStorage
      localStorage.setItem('lastDeletion', JSON.stringify(deletionRecord));
    } else {
      alert("No cards selected for deletion");
    }
  }

  const handleUploadImage = () => {
    setShowUpload(true)
  }

  const closeUpload = () => {
    setShowUpload(false)
  }

  // ✅ Handle search with localStorage
  const handleSearch = () => {
    if (searchTerm.trim()) {
      // Save search to history
      const searches = JSON.parse(localStorage.getItem('searchHistory') || '[]');
      const newSearches = [searchTerm, ...searches.filter(s => s !== searchTerm)].slice(0, 10);
      localStorage.setItem('searchHistory', JSON.stringify(newSearches));
      
      alert(`Searching for: ${searchTerm}`);
    }
  }

  return <>
    <div>
      <div className="w-full h-[60px] flex flex-row justify-between items-center border-b-1 border-gray-300">
        <div>
          <input 
            className="p-2 rounded-sm border-1 border-gray-800 text-gray-600 placeholder-gray-600" 
            type="text" 
            placeholder="Search for ..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button 
            className="p-2 ml-3 transition-all duration-300 ease-in-out hover:bg-blue-300 cursor-pointer rounded-sm border-1 text-[14px] border-gray-800 bg-blue-600 h-[40px]"
            onClick={handleSearch}
          >
            Search
          </button>
        </div>
        <div>
          {/* Show selected cards info */}
          {selectedCardIds.length > 0 && (
            <span className="text-gray-600 mr-3 bg-blue-100 px-2 py-1 rounded">
              Selected: {selectedCardIds.length} card(s) - IDs: {selectedCardIds.join(', ')}
            </span>
          )}
          
          {/* Show deletion history count */}
          {deletedHistory.length > 0 && (
            <span className="text-gray-500 mr-3 text-sm">
              Deleted: {deletedHistory.length} batches
            </span>
          )}
          
          <button 
            onClick={handleDeleteBtn} 
            className={`cursor-pointer transition-all duration-300 ease-in-out p-2 rounded-sm border-1 text-[14px] border-gray-800 h-[40px] ${
              selectedCardIds.length > 0 ? 'bg-red-500 hover:bg-red-600 text-white' : 'bg-gray-400 hover:bg-gray-600 text-white'
            }`}
          >
            Delete ({selectedCardIds.length})
          </button>
          
          <button className="cursor-pointer transition-all duration-300 ease-in-out p-2 ml-3 mr-3 rounded-sm text-[14px] border-1 border-gray-200 text-black bg-white hover:bg-gray-300 hover:text-black h-[40px]">
            Import From Unsplash
          </button>
          
          <button 
            className="cursor-pointer transition-all duration-300 ease-in-out p-2 rounded-sm border-1 text-[14px] border-gray-800 bg-blue-600 hover:bg-blue-300 h-[40px]" 
            onClick={handleUploadImage}
          >
            Upload File
          </button>
          
        </div>
      </div>
    </div>
    
    {/* Modal overlay */}
    {showUpload && (
      <div className="fixed inset-0 bg-gray-400/50 bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white p-6 rounded-lg relative">
          <button 
            onClick={closeUpload}
            className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-xl"
          >
            ×
          </button>
          <UploadImage onClose={closeUpload} />
        </div>
      </div>
    )}
  </>
}