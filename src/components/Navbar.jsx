import { Menu } from "lucide-react";
import React from "react";

function Navbar() {
  return (
    <div className="text-white flex justify-between items-center px-5 bg-black">
      <div className="flex">
        <h3>DVSY</h3>
      </div>

      <div className="sm:flex px-5 py-3 hidden ">
        <ul className="flex gap-7 px-5">
          <li className=" rounded-[5px]  bg-zinc-800 text-white text-sm font-semibold  px-2 py-2   border border-white/20">
            DESIGNERS
          </li>
          <li className=" rounded-[5px]  bg-zinc-800 text-white text-sm font-semibold  px-2 py-2  border border-white/20">
            COLLABS
          </li>
          <li className=" rounded-[5px]  bg-zinc-800 text-white text-sm font-semibold  px-2 py-2  border border-white/20">
            EVENTS
          </li>
          <li className=" rounded-[5px]  bg-zinc-800 text-white text-sm font-semibold  px-2 py-2  border border-white/20">
            BLOG
          </li>
          <li className=" rounded-[5px]  bg-zinc-800 text-white text-sm font-semibold  px-2 py-2  border border-white/20">
            CARD
          </li>
          <button className=" rounded-[5px] px-2 py-2 bg-red-500">GET IN TOUCH</button>
        </ul>
      </div>

      <Menu className="md:hidden"/>
    </div>
  );
}

export default Navbar;
