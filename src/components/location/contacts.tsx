import { Mail, Phone, Send, User } from "lucide-react"
import { useState } from "react"

export const Contacts = () => {

  const [name, setName] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: any) => {
    e.preventDefault()
    const data = {
      name,
      message
    }

    alert(`Usuario: ${data.name}, messagem: ${data.message}`)

    setName("")
    setMessage("")
  }

  return (
    <div className="h-full w-full max-w-[700px] md:w-[50%]">
      <h1 className="text-[#4B2E2B] font-medium text-2xl md:text-3xl">Contatos</h1>
      <section className="flex flex-col md:justify-between gap-3 xl:gap-20">
        <div className="flex flex-col gap-6 mt-6 text-[#4B2E2B]">
          <div className="flex gap-8  lg:text-3xl">
            <span className="flex gap-3 items-center text-lg lg:text-2xl font-medium">
              <Phone />
              <p>11 1234-5678</p>
            </span>
            <span className="flex gap-3 items-center text-lg lg:text-2xl font-medium">
              <Phone />
              <p>11 1234-5678</p>
            </span>
          </div>
          <span className="flex gap-3 items-center text-lg lg:text-2xl font-medium">
            <Mail />
            <p>example@example.com.br</p>
          </span>
        </div>
        <div className="flex flex-col gap-6 text-[#4B2E2B] mt-8">
          <h1 className="text-[#4B2E2B] font-regular text-xl sm:text-3xl">
            Envie uma mensagem
          </h1>
          <form onSubmit={handleSubmit}
            className="flex gap-5 flex-col w-full"
          >
            <label className={`w-full p-2 flex gap-3 rounded-sm border-[#4B2E2B] ${name.length > 0 && "border"}`}>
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
            <label className={`w-full p-4 flex gap-3 rounded-sm border-[#4B2E2B] border`}>
              <input
                type="text"
                placeholder="Escreva sua mensagem"
                value={message}
                className="outline-0 text-xl w-full"
                onChange={e => setMessage(e.target.value)}
                required
              />
              <button
                type="submit"
                className="hover:cursor-pointer"
              >
                <Send />
              </button>
            </label>
          </form>
        </div>
      </section>
    </div>
  )
}
