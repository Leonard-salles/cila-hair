import { ButtonIcon } from "@/components/button-icon/button-icon"
import { Eye, EyeClosed, LogIn, User } from "lucide-react"
import { useState, type FormEvent } from "react"

import CircularProgress from '@mui/material/CircularProgress';

import Alisamento from "@/assets/service-images/alisamento.png"
import Dreads from "@/assets/service-images/dreads-masculino.png"
import { useAuthentication } from "@/hooks/useAuthentication"
import { useNavigate } from "react-router-dom"

export const LoginAdmin = () => {

    const [isVisible, setIsVisible] = useState<boolean>(false)

    const [email, setEmail] = useState<string>("")
    const [password, setPassword] = useState<string>("")

    const { login, error, loading } = useAuthentication()

    const navigate = useNavigate()

    const handleSubmit =  async(e: FormEvent) => {
        e.preventDefault()

        const data = {
            email,
            password,
        }

        
        await login(data)
        
        if (error){
            console.log(error)
            return
        }
        
        navigate("/home/admin")

    }

    return (
        <div className="p-4 sm:p-0 bg-gradient-to-r flex justify-center items-center from-[#4B2E2B] to-[#A9746E] z-0 min-h-[82.8dvh]">
            <img 
                src={Alisamento} 
                alt="box-braids-image" 
                className="hidden md:inline md:absolute bottom-0 w-[650px] left-0 "
            />
            <img 
                src={Dreads} 
                alt="box-braids-image" 
                className="hidden xl:inline xl:absolute bottom-0 w-[650px] right-[10%] "
            />
            <form onSubmit={handleSubmit} className="relative flex flex-col gap-15 p-10 w-full sm:w-[500px] sm:h-[500px] bg-white/30 bg-opacity-20 backdrop-blur-lg rounded-md shadow-2xl z-20">
                <header className="text-white flex flex-col gap-3">
                    <h1 className="text-3xl font-semibold">Faça seu Login</h1>
                    <p className="text-xl">Insira suas credenciais de acesso.</p>
                </header>
                <main className="w-full flex flex-col gap-7">
                    <label className="p-3 border flex items-center justify-between border-white w-full text-white">
                        <input
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            required
                            className="text-lg outline-none w-full"
                        />
                        <User size={24} color="#fff" />
                    </label>
                    <label className="p-3 border flex items-center justify-between border-white w-full text-white">
                        <input
                            type={isVisible ? "text" : "password"}
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            required
                            className="text-lg outline-none w-full"
                        />
                        {isVisible ? <Eye className="cursor-pointer" onClick={() => setIsVisible(false)} size={24} color="#fff" /> :
                            <EyeClosed className="cursor-pointer" onClick={() => setIsVisible(true)} size={24} color="#fff" />}
                    </label>
                </main>
                <ButtonIcon
                    disabled={loading}
                    className="bg-transparent text-white border border-white font-medium hover:bg-white/30"
                    text={loading ? "Carregando..." : "Entrar"}
                    icon={loading ? "": <LogIn />}
                />
                <p className="text-red-800 text-center -mt-6">{error}</p>
            </form>
        </div>
    )
}
