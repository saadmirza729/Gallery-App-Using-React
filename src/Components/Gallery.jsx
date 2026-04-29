import React, { useEffect, useState } from "react";

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(25); // Default limit 25

  const fetchImages = () => {
    // API URL mein page aur limit dynamic pass kar rahe hain
    fetch(`https://picsum.photos/v2/list?page=${page}&limit=${limit}`)
      .then((response) => response.json())
      .then((data) => {
        // Agar page 1 hai to fresh data, warna purane data mein naya data add karein (Load More ke liye)
        if (page === 1) {
          setImages(data);
        } else {
          setImages((prev) => [...prev, ...data]);
        }
      });
  };

  // Jab bhi page ya limit change hogi, ye function chalega
  useEffect(() => {
    fetchImages();
  }, [page, limit]);

  return (
    <div className="p-4">
      {/* --- Filters Section (Limit Selection) --- */}
      <div className="mb-6 flex gap-4 items-center justify-center">
        <label className="font-bold">Images per page:</label>
        {[25, 50, 100].map((num) => (
          <button
            key={num}
            onClick={() => {setLimit(num); setPage(1);}} // Limit change pe page 1 pe reset karein
            className={`px-4 py-2 rounded ${limit === num ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
          >
            {num}
          </button>
        ))}
      </div>

      {/* --- Image Grid --- */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.map((image, index) => (
          <img
            key={`${image.id}-${index}`}
            src={image.download_url}
            alt={image.author}
            className="w-full h-64 object-cover rounded-lg shadow-md"
            loading="lazy"
          />
        ))}
      </div>

      {/* --- Action Buttons (Load More & Pagination) --- */}
      <div className="mt-8 flex flex-col items-center gap-4">
        
        {/* Load More Button */}
        <button 
          onClick={() => setPage((prev) => prev + 1)}
          className="bg-green-600 text-white px-8 py-2 rounded-full hover:bg-green-700 transition"
        >
          Load More
        </button>

        {/* Numeric Pagination (1, 2, 3, 4) */}
        <div className="flex gap-2">
          {[1, 2, 3, 4].map((num) => (
            <button
              key={num}
              onClick={() => {
                setImages([]); // Purani images clear karke specific page pe jane ke liye
                setPage(num);
              }}
              className={`w-10 h-10 rounded-full ${page === num ? 'bg-blue-600 text-white' : 'bg-gray-300'}`}
            >
              {num}
            </button>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Gallery;