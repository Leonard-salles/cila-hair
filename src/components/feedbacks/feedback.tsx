import { useEffect, useState } from "react"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "../ui/carousel"
import { ButtonIcon } from "../button-icon/button-icon"
import { MessageSquareQuote } from "lucide-react"
import { Modal } from "../modal/modal"
import { UserMessager } from "../form-user-message/user-message"

type feedbackType = {
  name: string,
  message: string
}

export const Feedback = () => {

  const [feedbacks, setFeedbacks] = useState<feedbackType[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState<string>("")
  const [subTitle, setSubTitle] = useState<string>("")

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

  useEffect(() => {
    setTitle("Avalie seu atendimento")
    setSubTitle("Compartilhe seu feedback e nos ajude a criar uma experiência ainda melhor para você.")
  }, [title])

  return (
    <div
      className="min-h-105 sm:min-h-125 gap-10 h-full
      p-[50px]
      bg-gradient-to-t from-[#4B2E2B] to-[#A9746E] mt-15 flex flex-col justify-center"
    >
      <div className="flex flex-col md:flex-row items-baseline gap-4 justify-between">
        <h1 className="text-white font-bold text-2xl sm:text-3xl  pt-12">Veja o que falam de nós!</h1>
        <Modal
          title={title}
          subTitle={subTitle}
          open={isModalOpen}
          onOpenChange={setIsModalOpen}
          buttonOpen={
            <ButtonIcon
              className="hover:pr-15"
              text="Deixe um Feedback"
              icon={<MessageSquareQuote />}
            />
          }
          form={<UserMessager
            onSubmissionSuccess={() => setIsModalOpen(false)}
            changeTitle={setTitle}
            changeSubTitle={setSubTitle}
          />}
        />
      </div>
      <Carousel>
        <CarouselContent className="flex gap-7 pb-5">
          {feedbacks && feedbacks.map((feedback) => (
            <CarouselItem
              key={feedback.name}
              className="basis-65 h-80 md:basis-80 md:h-90 bg-white p-6 pl-10 text-center sm:text-left text-[#4B2E2B] flex flex-col mb-[2%] gap-6"
            >
              <span className="text-md font-semibold h-[70%]">
                {feedback.message}
              </span>
              <p className="text-md font-medium mb-6">{feedback.name}</p>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="cursor-pointer" />
        <CarouselNext className="cursor-pointer" />
      </Carousel>
    </div>
  )
}
