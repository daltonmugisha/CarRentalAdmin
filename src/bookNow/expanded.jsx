import React from "react";

const ExpandedDetails = ({ expanded, searchResults, handleBookNow }) => {
  return (
    expanded &&
    searchResults &&
    searchResults !== "not_found" && (
      <div className="flex flex-col justify-center items-center min-h-screen p-6">
        <div className="w-full max-w-lg md:max-w-xl p-4 bg-white rounded-md shadow-md border border-gray-200 flex flex-col items-center space-y-4 mx-auto">
          <h1 className="font-bold text-lg sm:text-xl -mt-3 text-center bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">
            More about
          </h1>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 w-full">
            <img
              src={searchResults.image}
              alt={searchResults.name}
              className="w-full sm:w-1/2 h-auto object-cover rounded-md"
            />
            <div className="w-full sm:w-1/2 pl-0 sm:pl-4 text-center sm:text-left">
              <h2 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent">
                {searchResults.name}
              </h2>
              <p className="text-gray-600 mt-2 text-sm sm:text-base">
                {searchResults.description}
              </p>
              <p className="text-gray-700 mt-2 font-semibold text-sm sm:text-base">
                Location: {searchResults.address}
              </p>
              <p className="text-gray-700 font-semibold text-sm sm:text-base">
                Price Range: {searchResults.priceRange}
              </p>
              <p className="text-gray-700 font-semibold text-sm sm:text-base">
                Rating: {searchResults.rating} ⭐
              </p>
              <hr className="my-3 border-gray-200" />
              <div className="text-center">
                <button
                  onClick={handleBookNow}
                  className="text-lg font-semibold bg-gradient-to-r from-[#57007B] to-[#F76680] bg-clip-text text-transparent"
                >
                  Book now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  );
};

export default ExpandedDetails;
