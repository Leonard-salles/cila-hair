import { useState, type FormEvent } from "react";

import { DateComponent } from "../date-component/date";
import { ButtonIcon } from "../button-icon/button-icon";
import { CalendarDays, MoveRight, User } from "lucide-react";

import whatsappIcon from "@/assets/whatsapp-icon.svg"
import { Popover } from "@radix-ui/react-popover";
import { PopoverContent, PopoverTrigger } from "../ui/popover";
import { Button } from "../ui/button";
import { Calendar } from "../ui/calendar";

interface FormProps {
    service: string
    changeSubmitForm: any
}

export const Form = ({ service, changeSubmitForm }: FormProps) => {

    const [date, setDate] = useState<Date | undefined>()
    const [hour, setHour] = useState<any>()
    const [name, setName] = useState<string>("")
    const [whatsapp, setWhatsapp] = useState<string>("")
    const [birtday, setBirtday] = useState<any>("")
    const [open, setOpen] = useState(false)

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault()

        // const data = {
        //     date,
        //     hour,
        //     name,
        //     whatsapp,
        //     birtday,
        //     service
        // }
        // // alert(`Dados recebidos, serviço:${service} data:${data.date} hora: ${data.hour}, nome:${name}, telefone:${whatsapp}, aniversario: ${birtday}`)
        console.log(service)
        changeSubmitForm("success")
    }

    const getToday = () => {
        const today = new Date()

        return today
    }

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <DateComponent
                dateValue={date}
                changeDate={setDate}
                hour={hour}
                hourChange={setHour}
            />

            <div className="flex flex-col gap-4 text-[#4B2E2B]">
                <div>
                    <p>Nome</p>
                    <label className="w-full border border-[#4B2E2B] flex gap-3 p-3">
                        <input
                            className="outline-none border-none w-full"
                            required
                            placeholder="Insira seu Nome"
                            value={name}
                            onChange={e => setName(e.target.value)}
                        />
                        <User color="#4B2E2B" />
                    </label>
                </div>

                <div>
                    <p>Número de telefone</p>
                    <label className="w-full border border-[#4B2E2B] flex gap-3 p-3">
                        <input
                            className="outline-none border-none w-full"
                            type="tel"
                            required
                            placeholder="Ex: 1234567890"
                            value={whatsapp}
                            onChange={e => setWhatsapp(e.target.value)}
                        />
                        <img
                            src={whatsappIcon}
                            alt="icone whatsapp"
                            className="w-[24px]"
                        />
                    </label>
                </div>

                <div>
                    <p>Data de aniversário</p>
                    <Popover open={open} onOpenChange={setOpen}>
                        <PopoverTrigger asChild>
                            <Button
                                id="date-picker"
                                className="min-w-32 p-3 justify-between font-normal text-[#4B2E2B] cursor-pointer rounded-none
                            bg-white hover:bg-white border border-[#4B2E2B] h-13"
                            >
                                {birtday ? birtday : ""}
                                <CalendarDays />
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto overflow-hidden p-0 z-999" align="start">
                            <Calendar
                                mode="single"
                                selected={birtday}
                                captionLayout="dropdown"
                                onSelect={(date) => {
                                    setBirtday(date.toLocaleDateString())
                                    setOpen(false)
                                }}
                                required
                                disabled={{ after: getToday() }}
                            />
                        </PopoverContent>
                    </Popover>
                </div>
            </div>

            <div className="w-full flex flex-col sm:flex-row gap-4 justify-between">
                <Button
                    className=" rounded-none h-12 cursor-pointer"
                    onClick={() => changeSubmitForm("cancel")}
                    variant="destructive"
                >
                    Cancelar
                </Button>
                <ButtonIcon
                    text="Confirmar Horário"
                    className="hover:bg-[#fbff00] text-md sm:text-medium"
                    icon={<MoveRight />}
                />
            </div>
        </form>
    )
}
