import { MessageSquareHeart, Send, User } from "lucide-react"
import { useEffect, useState, type FormEvent } from "react"
import { LottieComponent } from "../lottie-component/lottie";

import feedbackAnimation from "@/assets/fu3nu42FTG.json"
import { ButtonIcon } from "../button-icon/button-icon";

interface UserMessagerProps {
    onSubmissionSuccess: () => void;
    changeTitle: any,
    changeSubTitle: any
}

export const UserMessager = ({ onSubmissionSuccess, changeTitle, changeSubTitle }: UserMessagerProps) => {
    const [name, setName] = useState('')
    const [message, setMessage] = useState('')
    const [submitedType, setSubmitedType] = useState("form")

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault()
        const data = {
            name,
            message
        }

        console.log(data)
        // alert(`Usuario: ${data.name}, messagem: ${data.message}`)
        setSubmitedType("success")

        //posteriormente adicionar casos de erro
    }

    useEffect(() => {
        if (submitedType === "success") {
            changeTitle("Sua voz é muito importante para nós!")
            changeSubTitle("Agradecemos imensamente seu feedback. É através de suas sugestões que podemos construir uma experiência cada vez melhor.")
        }
    }, [submitedType])

    const closeModal = () => {
        onSubmissionSuccess()
    }

    return (
        <>
            {submitedType === "form" ?
                <form onSubmit={handleSubmit}
                    className="flex gap-5 flex-col w-[80%] sm:w-full"
                >
                    <label className={`w-full p-2 flex gap-3 rounded-sm border sm:border-0 border-[#4B2E2B] ${name.length > 0 && "border"}`}>
                        <User />
                        <input
                            type="text"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            placeholder="Seu nome"
                            className="outline-0 text-xl"
                            required
                        />
                    </label>
                    <div>
                        <label className={`w-full p-3 flex gap-3 rounded-sm border-[#4B2E2B] border min-h-20 items-center`}>
                            <textarea
                                placeholder="Escreva sua mensagem"
                                maxLength={250}
                                value={message}
                                className="outline-0 text-xl w-full"
                                onChange={e => setMessage(e.target.value)}
                                required
                            />
                            <button
                                type="submit"
                                className="hover:cursor-pointer h-full"
                            >
                                <Send />
                            </button>
                        </label>
                        <p className="text-right">{message.length}/{250}</p>
                    </div>
                    <ButtonIcon
                        type="submit"
                        text="Enviar"
                        className="hover:bg-[#eee67d]"
                    />
                </form>
                : 
                <>
                    <div className="flex w-full items-center justify-center">
                        <LottieComponent
                            animation={feedbackAnimation}
                            className="w-[250px] h-[100px] sm:w-[500px] sm:h-[200px] mt-10 text-center"
                        />
                    </div>
                    <ButtonIcon
                        text="Feito"
                        icon={<MessageSquareHeart />}
                        onClick={closeModal}
                    />
                </>
            }
        </>
    )
}