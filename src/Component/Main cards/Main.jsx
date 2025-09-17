import React from "react";

function Main() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6">
      <div className="relative bg-gray-50 rounded-lg overflow-hidden flex items-center justify-start p-8">
        <div className="z-10 max-w-sm">
          <span className="text-sm text-gray-500">#House</span>
          <h2 className="text-2xl font-bold text-gray-900 mt-2">
            Express Your Beautiful Life <br /> Through Furniture
          </h2>
        </div>
        <img
          src="https://demo.tailgrids.com/templates/shopper/build/src/assets/ecom-images/categories/category-03/image-01.jpg"
          alt=""
          className="absolute bottom-0 right-4 w-full"
        />
      </div>

      <div className="flex flex-col gap-4">
        <div className="relative bg-blue-100 rounded-lg overflow-hidden flex items-center justify-between p-6">
          <div>
            <span className="text-sm text-gray-500">#Accessories</span>
            <h2 className="text-xl font-bold text-gray-900 mt-2">
              Discover Our Acc6essories <br /> Collection
            </h2>
          </div>

          <img
            src="https://demo.tailgrids.com/templates/shopper/build/src/assets/ecom-images/categories/category-03/image-02.jpg"
            alt=""
            className="w-full"
          />
        </div>

        <div className="relative rounded-lg overflow-hidden flex items-center justify-between p-6">
          {/* Text */}
          <div>
            <span className="text-sm text-gray-500">#Office</span>
            <h2 className="text-xl font-bold text-gray-900 mt-2">
              Make Your Workspace More <br /> Comfortable
            </h2>
          </div>
          <img
            src="https://demo.tailgrids.com/templates/shopper/build/src/assets/ecom-images/categories/category-03/image-03.jpg"
            alt=""
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
}

export default Main;
