import logo from "@/assets/logo_img.png"
import { NavLink } from "react-router-dom"


export const Footer = () => {
  return (
    <div className="flex flex-col justify-between gap-3 sm:flex-row w-full relative items-center p-4  bg-gradient-to-r from-[#A9746E]  to-[#4B2E2B]">
      <NavLink to="/login" className="font-serif text-3xl text-[#fff] sm:text-5xl flex items-center gap-1.5 sm:gap-4 select-none">
        <img src={logo} alt="logo" className="w-10 h-10 sm:w-17 sm:h-17 " />
        Cila Braids e Hair
      </NavLink>
    </div>
  )
}
