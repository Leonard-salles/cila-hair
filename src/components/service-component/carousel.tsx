import { MoveRight } from "lucide-react";
import { ButtonIcon } from "../button-icon/button-icon";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "../ui/carousel";
import { useEffect, useState } from "react";
// import Autoplay from "embla-carousel-autoplay"

import trancas from "../../assets/images/trancas.png"
import dreads from "../../assets/images/dreads.png"
import alisamento from "../../assets/images/alisamento.png"
import pintura from "../../assets/images/pintura.png"

type data = {
    text: string,
    link: string,
    image: string
}

export const CarouselComponent = () => {

    const [items, setItems] = useState<data[]>([])

    const data: data[] = [
        {
            text: "Tranças",
            link: "trancas",
            image: trancas
        },
        {
            text: "Alisamento",
            link: "alisamento",
            image: alisamento
        },
        {
            text: "Dreads",
            link: "dreads",
            image: dreads
        },
        {
            text: "Pintura",
            link: "pintura",
            image: pintura
        },
        {
            text: "Pintura",
            link: "pintura",
            image: pintura
        },
        {
            text: "Pintura",
            link: "pintura",
            image: pintura
        },
        {
            text: "Pintura",
            link: "pintura",
            image: pintura
        },
        {
            text: "Pintura",
            link: "pintura",
            image: pintura
        },
        // {
        //     text: "Escovação",
        //     link: "escovacao",
        //     image: "null"
        // },
        // {
        //     text: "Luzes",
        //     link: "luzes",
        //     image: "null"
        // },
        // {
        //     text: "Cilios",
        //     link: "cilios",
        //     image: "null"
        // },
        // {
        //     text: "Manicure",
        //     link: "manicure",
        //     image: "null"
        // },
        // {
        //     text: "Cortes",
        //     link: "corte",
        //     image: "null"
        // },
        // {
        //     text: "Hidratação",
        //     link: "hidratacao",
        //     image: "null"
        // },
    ]

    // const plugin = useRef(
    //     Autoplay({ delay: 2000, stopOnInteraction: true })
    // )

    useEffect(() => {
        setItems(data)
    }, [])

    return (

        <Carousel
            className="w-[82%] sm:w-[98%] xl:w-full m-auto"
        >
            <CarouselContent className="flex gap-10 lg:gap-15 ml-5 mt-10">
                {items && <>
                    {items.map((item) => (
                        <CarouselItem
                            key={item.text}
                            className="basis-50 h-[300px] sm:basis-78 sm:h-[460px]
                            bg-gradient-to-r from-[#8B5E3C]  to-[#D2B48C] p-0
                        "
                        >
                            <div
                                className={`bg-cover bg-center h-full w-full`}
                                style={{ backgroundImage: `url('${item.image}')` }}
                            >
                                <div
                                    className="flex justify-end flex-col gap-7 pb-[20%] pl-[5%] h-full w-full 
                                lg:bg-[#00000091] lg:opacity-0 hover:opacity-80 transition-all duration-300
                                "
                                >
                                    <h1 className="font-semibold text-3xl text-white">{item.text}</h1>
                                    <span className="w-35 hover:w-45 transition-all duration-400">
                                        <ButtonIcon
                                            text="Agendar"
                                            link={`/scheduling/${item.link}`}
                                            icon={<MoveRight />}
                                        />
                                    </span>
                                </div>
                            </div>
                        </CarouselItem>
                    ))}
                </>}
            </CarouselContent>
            <CarouselPrevious className="cursor-pointer hover:bg-gray-300" />
            <CarouselNext className="cursor-pointer hover:bg-gray-300" />
        </Carousel >
    )
}
