import React from "react";

const Card = () => {
  return (
    <div>
      <main className="flex justify-center items-center ">
        <div className="border-1 p-4 px-6 rounded-md flex flex-col justify-center items-center">
          <h1 className="text-2xl font-bold">Prettier Code</h1>
          <p className="text-gray-700 text-sm mt-2">
            Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet consectetur.
          </p>
          <button className="mt-3 bg-gray-400 p-2 px-4 rounded-sm hover:bg-gray-300 font-semibold flex flex-col justify-center items-center">
            Checks
          </button>
        </div>
      </main>
    </div>
  );
};

export default Card;
