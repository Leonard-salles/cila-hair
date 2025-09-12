import { useEffect, useState } from "react"
import { Carousel, CarouselContent, CarouselItem } from "../ui/carousel"

type feedbackType = {
  name: string,
  message: string
}

export const Feedback = () => {

  const [feedbacks, setFeedbacks] = useState<feedbackType[]>([])

  const feedbackData: feedbackType[] = [
    {
      name: "Marina Costa",
      message: "Maravilhoso! A cor do meu cabelo ficou exatamente como eu queria, e a equipe é super atenciosa. Recomendo muito!"
    },
    {
      name: "Sofia",
      message: "Tranças perfeitas e um atendimento impecável! Adorei a paciência e o cuidado com meu cabelo."
    },
    {
      name: "Ana Paula Ribeiro",
      message: "Simplesmente perfeito! O atendimento é impecável e o espaço é lindo. O tratamento que fiz deixou meu cabelo com um brilho e uma maciez que eu nunca tinha visto. Virei cliente!"
    },
    {
      name: "Beatriz Gomes",
      message: "Sempre que venho aqui, é uma experiência única. A qualidade dos produtos é excelente e o cuidado que eles têm com cada detalhe faz toda a diferença."
    },
    {
      name: "Laura Pires",
      message: "O trabalho ficou lindo, e o melhor: sem sentir dor ou repuxar! O resultado superou minhas expectativas."
    },
    {
      name: "Laura Pires",
      message: "O trabalho ficou lindo, e o melhor: sem sentir dor ou repuxar! O resultado superou minhas expectativas."
    },
    {
      name: "Laura Pires",
      message: "O trabalho ficou lindo, e o melhor: sem sentir dor ou repuxar! O resultado superou minhas expectativas."
    },
  ]

  useEffect(() => {
    setFeedbacks(feedbackData)
  }, [])

  return (
    <div
      className="min-h-105 sm:min-h-125 gap-10 h-full
      bg-gradient-to-t from-[#4B2E2B] to-[#A9746E] mt-15 pl-6 flex flex-col justify-center"
    >
      <h1 className="text-white font-bold text-2xl sm:text-3xl pt-5">Veja o que falam de nós!</h1>
      <Carousel>
        <CarouselContent className="flex gap-7 pb-5">
          {feedbacks && feedbacks.map((feedback) => (
            <CarouselItem
              key={feedback.name}
              className="basis-80 h-90 bg-white p-6 text-[#4B2E2B] flex flex-col mb-[2%] gap-6"
            >
              <span className="text-lg font-semibold h-[70%]">
                {feedback.message}
              </span>
              <p className="text-md font-medium mb-6">{feedback.name}</p>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  )
}
