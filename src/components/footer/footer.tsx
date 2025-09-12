import logo from "@/assets/logo_img.png"
import  InstagramIcon from "@/assets/instagram-icon.svg"
import { NavLink } from "react-router-dom"



export const Footer = () => {
  return (
    <div className="w-full relative flex justify-between items-center p-4  bg-gradient-to-r from-[#A9746E]  to-[#4B2E2B]">
      <NavLink to="/" className="font-serif text-xl text-[#fff] sm:text-5xl flex items-center gap-1.5 sm:gap-4 select-none">
        <img src={logo} alt="logo" className="w-8 h-8 sm:w-17 sm:h-17 " />
        Cila Hair
      </NavLink>

      <div className="flex gap-1.5 text-white items-center">
        <img 
          src={InstagramIcon} 
          alt="instagram logo" 
          className="w-[32px]"
        />
        <a 
          href="https://www.instagram.com/cilahair_?igsh=MWJmcmJkam1vZGZiaA==" 
          target="_blank"
          className="text-xl hover:underline"
        >
          @CilaHair
        </a>
      </div>

      <p className="text-white text-xl">&copy; Todos os direitos reservados</p>
    </div>
  )
}
