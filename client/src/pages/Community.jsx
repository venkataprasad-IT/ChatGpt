import React, { useEffect, useState } from "react";
import { dummyPublishedImages } from "../assets/assets"; // ✅ Correct path
import Loading from "./Loading";

const Community = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch images (simulated)
  useEffect(() => {
    const fetchImages = async () => {
      setLoading(true);
      // Simulate API call delay
      setTimeout(() => {
        setImages(dummyPublishedImages);
        setLoading(false);
      }, 1200);
    };

    fetchImages();
  }, []);

  // Show loading animation
  if (loading) {
    return (
      <div className="flex justify-center items-center w-full h-full">
        <Loading />
      </div>
    );
  }

  return (
    <div className="p-6 pt-12 xl:px-12 2xl:px-20 w-full mx-auto h-full overflow-y-scroll">
      <h2 className="text-2xl font-semibold mb-8 text-gray-800 dark:text-white">
        Community Images
      </h2>

      {images.length > 0 ? (
        <div className="flex flex-wrap max-sm:justify-center gap-6">
          {images.map((item, index) => (
            <a
              key={index}
              href={item.imageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative group rounded-xl overflow-hidden border border-gray-200 dark:border-gray-600 shadow-lg hover:shadow-xl transition-all duration-300 bg-white dark:bg-gray-800"
            >
              <img
                src={item.imageUrl}
                alt={`Community Image ${index + 1}`}
                className="w-60 h-40 md:h-50 2xl:h-62 object-cover group-hover:scale-105 transition-transform duration-300 ease-in-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300"></div>
              <p className="absolute bottom-2 right-2 text-xs bg-black/70 backdrop-blur text-white px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition duration-300">
                Created by {item.userName}
              </p>
            </a>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center mt-20">
          <div className="text-gray-400 dark:text-gray-500 text-6xl mb-4">📷</div>
          <p className="text-center text-gray-600 dark:text-gray-400 text-lg">
            No images available yet.
          </p>
          <p className="text-center text-gray-500 dark:text-gray-500 text-sm mt-2">
            Be the first to share your generated images!
          </p>
        </div>
      )}
    </div>
  );
};

export default Community;
