import React from "react";
import cardimage from "../../src/assets/cardimg.jpg"

function Banner() {
  return (
    <div>
      <div class="bg-black text-white py-15">
        <div class="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-100 text-center">
          <div>
            <p class="text-sm text-gray-400 uppercase">Designers</p>
            <h2 class="text-4xl font-semibold mt-2">150+</h2>
          </div>

          <div>
            <p class="text-sm text-gray-400 uppercase">Clients</p>
            <h2 class="text-4xl font-semibold mt-2">500+</h2>
          </div>

          <div>
            <p class="text-sm text-gray-400 uppercase">Masterpieces</p>
            <h2 class="text-4xl font-semibold mt-2">20K+</h2>
          </div>

          <div>
            <p class="text-sm text-gray-400 uppercase">Events</p>
            <h2 class="text-4xl font-semibold mt-2">50+</h2>
          </div>
        </div>
      </div>
      <div className="flex bg-black">
        <div className="bg-zinc-800 rounded-xl border border-neutral-700 p-6 h-120 w-300 mt-5 mx-2 text-white">
          <p className="mt-5 text-gray-400"> ABOUT</p>
          <h1 className="mt-30 text-4xl">WHERE FASHION MEETS <br></br>
          FREEDOM</h1>

          <div className="flex mt-5 gap-15">
            <p className="max-w-100 text-gray-400">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </p>
            <p className="max-w-100 text-gray-400">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
            </p>
          </div>
        </div>

       <div className="bg-zinc-800 rounded-xl border border-neutral-700 h-120 w-300 mt-5 mx-2 overflow-hidden">
  <img src={cardimage} className="w-full h-full object-cover" />
</div>
      </div>
    </div>
  );
}

export default Banner;
