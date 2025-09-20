import { MoveRight } from "lucide-react";
import { ButtonIcon } from "../button-icon/button-icon";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "../ui/carousel";
import { useEffect, useState } from "react";
// import Autoplay from "embla-carousel-autoplay"

import { Modal } from "../modal/modal";
import { Agendamento } from "../form-agendamento/agendamento";
import { serviceData } from "@/utils/carousel-data/service-data";


type DataItem = {
    text: string,
    link: string,
    image: string
}

export const CarouselComponent = () => {

    const [items, setItems] = useState<DataItem[]>([])

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedService, setSelectedService] = useState('');
    const [title, setTitle] = useState<string>("")
    const [subTitle, setSubTitle] = useState<string>("")

    const openModal = (serviceLink: string) => {
        setSelectedService(serviceLink);
        setIsModalOpen(true);
    };

    useEffect(() => {
        setItems(serviceData())
        setTitle("Marque uma visita.")
        setSubTitle("Estamos prontos para cuidar de você. Agende seu horário agora mesmo.")
    }, [])

    return (
        <div>

            <Carousel
                className="w-[82%] sm:w-[98%] xl:w-full m-auto"
            >
                <CarouselContent className="gap-10 lg:gap-15 ml-5 mt-10">
                    {items && <>
                        {items.map((item) => (
                            <CarouselItem
                                key={item.text}
                                className="basis-50 h-[300px] sm:basis-80 sm:h-[450px]
                        bg-gradient-to-r from-[#8B5E3C]  to-[#D2B48C] p-0
                        "
                            >
                                <div
                                    className={`bg-cover bg-center h-full w-full`}
                                    style={{ backgroundImage: `url('${item.image}')` }}
                                >
                                    <div
                                        className={`flex justify-end flex-col gap-7 pb-[20%] pl-[5%] h-full w-full
                                    lg:bg-[#00000091] xl:opacity-0 hover:opacity-80 focus:opacity-100 transition-all duration-300
                                    `}
                                    >
                                        <h1 className="font-semibold text-3xl text-white">{item.text}</h1>
                                        <span className="w-35 hover:w-45 transition-all duration-400">
                                            <ButtonIcon
                                                className="w-full hover:w-[120%]"
                                                type="button"
                                                text="Agendar"
                                                icon={<MoveRight />}
                                                onClick={() => openModal(item.link)}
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
            <Modal
                open={isModalOpen}
                title={title}
                subTitle={subTitle}
                onOpenChange={setIsModalOpen}
                form={<Agendamento 
                    service={selectedService} 
                    onSubmissionSuccess={() => setIsModalOpen(false)}
                    changeTitle={setTitle}
                    changeSubTitle={setSubTitle}
                />}
            />
        </div>
    )
}
