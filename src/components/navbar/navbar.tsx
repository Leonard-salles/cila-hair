import { NavLink } from "react-router-dom"

export const NavBar = () => {
  return (
    
    <nav className="flex justify-between p-6 min-h-25 items-center">
      <span className="flex items-center gap-3">
        Logo
        <NavLink to="/" className="font-serif text-[#51322F] text-7xl">Cila Hair</NavLink>
      </span>
      <ul className="flex gap-5">
        <li> <NavLink to="/" className={({isActive}) => `transition-colors duration-300 p-3 text-[#51322F] font-medium hover:bg-[#51322F] hover:text-white ${isActive ? "bg-[#51322F] text-white" : ""}`}>Início</NavLink></li>
        <li> <NavLink to="/scheduling" className={({isActive}) => `transition-colors duration-300 p-3 text-[#51322F] font-medium hover:bg-[#51322F] hover:text-white ${isActive ? "bg-[#51322F] text-white" : ""}`}>Agendamentos</NavLink></li>
      </ul>
    </nav>
  )
}
