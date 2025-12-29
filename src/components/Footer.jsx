import React from "react";
import carddimg from "..//..//src/assets/carddimg.jpg";
import carddimgg from "..//..//src/assets/carddimgg.jpg"

function Footer() {
  return (
    <>
    <div className="bg-black text-white">
      <h1 className="text-4xl px-25 pt-20">OUR ADVANTAGES</h1>
      <div className="flex pt-5">
        <div className="">
          <div className="bg-zinc-800 rounded-xl border border-neutral-700 h-120 w-200 mt-5 mx-2 overflow-hidden">
            <img src={carddimg} className="w-full h-full object-cover" />
          </div>
        </div>

        <div className="">
          <div className="bg-zinc-800 rounded-xl border border-neutral-700 h-57.5 w-170 mt-5 mx-2">
            <h1 className="px-10 py-8">INDEPENDENT DESIGNERS</h1>
            <p className="px-10 text-gray-400">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehender.
            </p>
          </div>

          <div className="bg-zinc-800 rounded-xl border border-neutral-700 h-57.5 w-170 mt-5 mx-2">
            <h1 className="px-10 py-8">EXCLUSIVE & UNIQUITY</h1>
            <p className="px-10 text-gray-400">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehender.
            </p>
          </div>
        </div>
      </div>

      <div className="flex gap-6 mt-10">
        <div className="flex flex-col gap-6">
          <div className="bg-zinc-800 rounded-xl border border-neutral-700 h-57.5 w-170">
            <h1 className="px-10 py-8 text-white text-lg">
              HIGH QUALITY
            </h1>
            <p className="px-10 text-gray-400 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehenderit.
            </p>
          </div>

          <div className="bg-zinc-800 rounded-xl border border-neutral-700 h-57.5 w-170">
            <h1 className="px-10 py-8 text-white text-lg">
              ECO-FRIENDLY
            </h1>
            <p className="px-10 text-gray-400 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehenderit.
            </p>
          </div>
        </div>

        <div className="bg-zinc-800 rounded-xl border border-neutral-700 h-120 w-200 overflow-hidden">
          <img src={carddimgg} className="w-full h-full object-cover" alt="" />
        </div>
      </div>
    </div>
    

    <div className="bg-black">
    <h1>fsjfb</h1>
    </div>
    </>


  );
}

export default Footer;
