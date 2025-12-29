import React from "react";

function Card() {
  return (
    
      <div className="py-3 px-3 bg-black grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-2 gap-5">
        <div className="bg-zinc-800 rounded-xl border border-neutral-700 p-6 h-60 w-full text-white">
          <div className="gap-5">
            <p className="mt-2 text-2xl">INDEPENDENCY</p>
            <p className="mt-2">
              Explore the creativity of independent designers from around the
              globe.
            </p>
          </div>

          <div className="flex mt-10 gap-2">
            <p className="bg-zink-800">↗︎</p>
            <p>LEARN MORE</p>
          </div>
        </div>

        <div className="bg-zinc-800 rounded-xl border border-neutral-700 p-6 h-60 w-full text-white">
          <div className="gap-5">
            <p className="mt-2  text-2xl">UNIQUITY</p>
            <p className="mt-2">
              Discover the charm of unique pieces that stand out effortlessly.
            </p>
          </div>

          <div className="flex mt-10 gap-2">
            <p className="bg-zink-800">↗︎</p>
            <p>LEARN MORE</p>
          </div>
        </div>

        <div className="bg-zinc-800 rounded-xl border border-neutral-700 p-6 h-60 w-full text-white">
          <div className="gap-5">
            <p className="mt-2  text-2xl">QUALITY</p>
            <p className="mt-2">
              Experience unparalled craftsmanship and attention to detail.
            </p>
          </div>

          <div className="flex mt-10 gap-2">
            <p className="bg-zink-800">↗︎</p>
            <p>LEARN MORE</p>
          </div>
        </div>

        <div className="bg-zinc-800 rounded-xl border border-neutral-700 p-6 h-60 w-full text-white">
          <div className="gap-5">
            <p className="mt-2  text-2xl">SUSTAINABILITY</p>
            <p className="mt-2">
              Embrace eco-conscious fashion choices without compromising on
              style.
            </p>
          </div>

          <div className="flex mt-10 gap-2">
            <p className="bg-zink-800">↗︎</p>
            <p>LEARN MORE</p>
          </div>
        </div>
      </div>
    
  );
}

export default Card;
