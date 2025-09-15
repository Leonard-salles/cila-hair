import { NavLink } from "react-router-dom"

import logo from "@/assets/logo_img.png"

export const NavBar = () => {
  return (

    <nav className="flex justify-between p-2 sm:p-6 min-h-25 items-center">
      <span className="flex items-center gap-1 sm:gap-3">
        <NavLink to="/" className="font-serif text-2xl text-[#51322F] sm:text-6xl flex items-center gap-1.5 sm:gap-4 select-none">
          <img src={logo} loading="lazy" alt="logo" className="w-10 h-10 sm:w-19 sm:h-19 " />
          Cila Hair
        </NavLink>
      </span>
      <ul className="flex gap-1.5 sm:gap-5 text-[12px] sm:text-xl">
        <li> <NavLink to="/" className={({ isActive }) => `transition-colors duration-300 p-1.5 sm:p-3 text-[#51322F] font-medium hover:bg-[#51322F] hover:text-white ${isActive ? "bg-[#51322F] text-white" : ""}`}>Início</NavLink></li>
        <li> <NavLink to="/scheduling" className={({ isActive }) => `transition-colors duration-300 p-1.5 sm:p-3 text-[#51322F] font-medium hover:bg-[#51322F] hover:text-white ${isActive ? "bg-[#51322F] text-white" : ""}`}>Agendamentos</NavLink></li>
      </ul>
    </nav>
  )
}
