import { useEffect, useState } from "react";
import { Form } from "./form";
import { LottieComponent } from "../lottie-component/lottie";

import animation from "@/assets/Women with phone.json"
import { ButtonIcon } from "../button-icon/button-icon";
import { Heart } from "lucide-react";

interface AgendamentoProps {
  service: string;
  changeTitle: any;
  changeSubTitle: any;
  onSubmissionSuccess: () => void;
}

export const Agendamento = ({ service, onSubmissionSuccess, changeTitle, changeSubTitle }: AgendamentoProps) => {

  const [submitForm, setSubmitForm] = useState("form")

  const submited = () => {
    onSubmissionSuccess()
  }

  useEffect(() => {
    if (submitForm === "success") {
      changeTitle("Agendamento confirmado!")
      changeSubTitle("Sua solicitação foi registrada com sucesso. Aguarde que logo entraremos em contato para confirmar seu agendamento")
    }
  }, [submitForm])

  return (
    <div className="z-1000 w-[80%] sm:w-full">
      {submitForm === "form" ?
        <Form service={service} changeSubmitForm={setSubmitForm} />
        : submitForm === "cancel" ? <>
          {onSubmissionSuccess()}
        </>
          : submitForm === "success" &&
          <>
            <div className="w-full flex items-center justify-center">
              <LottieComponent
                className="h-60 w-60 mt-10 sm:h-70 sm:w-70 text-center"
                animation={animation}
              />
            </div>
            <div className="flex justify-end w-full">
              <ButtonIcon
                onClick={submited}
                text="Feito"
                className="mt-10 text-[#fff] bg-red-500 hover:bg-red-400 hover:pr-6"
                icon={<Heart fill="#FFF" />}
              />
            </div>
          </>
      }
    </div>
  )
}
