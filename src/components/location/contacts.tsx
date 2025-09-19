import { Mail, MapPinned } from "lucide-react"

import whatsappIcon from "@/assets/whatsapp-icon.svg"
import instagramIcon from "@/assets/instagram-icon.svg"

export const Contacts = () => {

  return (
    <div className="h-full w-full max-w-[700px] md:w-[50%]">
      <h1 className="text-[#4B2E2B] font-medium text-2xl md:text-3xl">Contatos</h1>
      <section className="flex flex-col md:justify-between gap-3 xl:gap-20">
        <div className="flex flex-col gap-6 mt-6 text-[#4B2E2B]">
          <div className="flex gap-8  lg:text-3xl">
            <span className="flex gap-3 items-center text-lg lg:text-2xl font-medium">
              <img
                src={whatsappIcon}
                alt="instagram logo"
                className="w-[34px]"
              />
              <a
                className="hover:underline"
                href="https://wa.me/5511921344113"
                target="_blank"
              >
                11 92134-4113
              </a>
            </span>
          </div>
          <span className="flex gap-3 items-center text-lg lg:text-2xl font-medium">
            <Mail />
            <a
              href="mailto:cilasantoshair@gmail.com"
              className="hover:underline"
            >
              cilasantoshair@gmail.com
            </a>
          </span>
          <span className="flex gap-3 items-center text-lg lg:text-2xl font-medium">
            <img
              src={instagramIcon}
              alt="instagram logo"
              className="w-[24px]"
            />
            <a
              href="https://www.instagram.com/cilahair_?igsh=MWJmcmJkam1vZGZiaA=="
              target="_blank"
              className="text-xl hover:underline"
            >
              @CilaHair
            </a>
          </span>
          <span className="flex gap-3 items-center text-lg lg:text-2xl font-medium">
            <MapPinned />
            <p className="text-[1rem]">Avenida Salgado Filho,1562 - sala 16. Centro Guarulhos. Cep 07115-000</p>
          </span>
        </div>
      </section>
    </div>
  )
}
