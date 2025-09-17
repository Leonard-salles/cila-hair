import { Send, User } from "lucide-react"
import { useState, type FormEvent } from "react"


interface UserMessagerProps {
    onSubmissionSuccess: () => void;
}

export const UserMessager = ({ onSubmissionSuccess }: UserMessagerProps ) => {
    const [name, setName] = useState('')
    const [message, setMessage] = useState('')

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault()
        const data = {
            name,
            message
        }

        alert(`Usuario: ${data.name}, messagem: ${data.message}`)
        
        setName("")
        setMessage("")
        
        onSubmissionSuccess()
    }

    return (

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
        </form>
    )
}