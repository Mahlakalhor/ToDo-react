import React from "react";
import "./index.css";

function App() {
  return (
    <div className="bg-[#f1f5f8] flex items-center justify-center px-4 py-30">
      <div className="w-[90vw] max-w-[600px] bg-white shadow-lg rounded-lg p-14 sm:p-12">
        <h1 className="text-[#063251] font-bold text-[28px] tracking-[1px] text-center">
          Grocery Bud
        </h1>

        <form className="mt-6 flex flex-col sm:flex-row gap-2 sm:gap-0 w-full">
          <input
            placeholder="e.g. bread"
            className="
              w-full bg-[#f1f5f8] text-[#063251] px-4 py-2
              rounded-md
              sm:rounded-l-md sm:rounded-r-none
            "
          />
          <button
            className="
              bg-[#a5d5f8] text-[#063251] font-semibold px-4 py-2
              rounded-md
              sm:rounded-l-none sm:rounded-r-md
              hover:bg-[#49a6e9] hover:text-white transition-all cursor-pointer
            "
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;
