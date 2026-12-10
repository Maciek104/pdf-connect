import { NavLink } from "react-router-dom";

import mergeIcon from "../assets/icons/build.svg";
import converterIcon from "../assets/icons/picture_as_pdf.svg";
import aboutIcon from "../assets/icons/info.svg";

const navLinkClassName = ({ isActive }: { isActive: boolean }) => `
  flex
  items-center
  justify-left
  p-4
  ${isActive ? "bg-gray-600" : "bg-gray-700"}
  text-purple-100
  font-semibold
  h-12
  w-full
  border-b
  border-purple-100
  hover:bg-gray-600
  hover:underline
`;

function Sidebar() {
  return (
    <div className="
        flex
        flex-col
        w-64
        h-full
        bg-gray-700

        shadow-lg
        overflow-y-auto
      ">
      <NavLink to="/merger" className={navLinkClassName}>
        <img src={mergeIcon} alt="" className="w-5 h-5 mr-2" />
        Merge PDF
      </NavLink>
      <NavLink to="/converter" className={navLinkClassName}>
        <img src={converterIcon} alt="" className="w-5 h-5 mr-2" />
        PDF to Images
      </NavLink>
      <NavLink to="/about" className={navLinkClassName}>
        <img src={aboutIcon} alt="About" className="w-5 h-5 mr-2" />
        About
      </NavLink>
    </div>
  );
}

export default Sidebar;