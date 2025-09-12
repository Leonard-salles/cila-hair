import { MoveRight } from "lucide-react"
import { ButtonIcon } from "../button-icon/button-icon"

type BannerProps = {
  image?: any
}

export const Banner = ({ image }: BannerProps) => {
  return (
    <div
      className="relative min-h-120 sm:min-h-140 
      bg-gradient-to-b from-[#4B2E2B] to-[#A9746E] z-0"
    >
      {image &&
        <img
          src={image}
          className="w-0 md:w-[320px] lg:w-[370px] absolute bottom-0 right-0"
        />}
      <div
        className="flex w-full md:w-1/2 flex-col justify-center
        pt-[10%] pl-6 pr-6 gap-2"
      >
        <h1
          className="text-white font-bold text-2xl sm:text-5xl"
        >
          <span className="text-[#FFD700] mr-2">
            Entrelaçando
          </span>
          histórias e estilo em cada
          <span className="text-[#FFD700] ml-2">
            atendimento
          </span>!
        </h1>
        <h3 className="text-white text-xl sm:text-xl font-light mb-6">
          Muito além da estética, criamos
          <span className="text-[#FFD700] ml-2">
            experiências
          </span>
        </h3>
        <ButtonIcon
          text="Agendar Agora"
          link="/scheduling"
          icon={<MoveRight />}
        />
      </div>
    </div>
  )
}
