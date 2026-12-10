import { Link } from "react-router-dom";

import homeIcon from "../assets/icons/home.svg";
import aboutIcon from "../assets/icons/info.svg";

function Sidebar() {
  return (
    <div className="
        flex
        flex-col
        w-64
        h-full
        bg-gray-700
        border-r-2
        border-gray-800
        shadow-lg
        overflow-y-auto
      ">
      <Link to="/home" className="
        flex
        items-center
        justify-left
        p-4
        bg-gray-700
        text-purple-100
        font-semibold
        h-12
        w-full
        border-b
        border-purple-100
        hover:bg-gray-600
        hover:underline
      ">
        <img src={homeIcon} alt="Home" className="w-5 h-5 mr-2" />
        HOME
      </Link>

      <Link to="/about" className="
        flex
        items-center
        justify-left
        p-4
        bg-gray-700
        text-purple-100
        font-semibold
        h-12
        w-full
        border-b
        border-purple-100
        hover:bg-gray-600
        hover:underline
      ">
        <img src={aboutIcon} alt="About" className="w-5 h-5 mr-2" />
        ABOUT
      </Link>
    </div>
  );
}

export default Sidebar;