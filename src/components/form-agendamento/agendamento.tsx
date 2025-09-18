import { useState } from "react";
import { Form } from "./form";

interface AgendamentoProps {
  service: string;
  onSubmissionSuccess: () => void;
}

export const Agendamento = ({ service, onSubmissionSuccess }: AgendamentoProps) => {

  const [submitForm, setSubmitForm] = useState("form")

  const submited = () => {
    onSubmissionSuccess()
  }
  return (
    <div className="z-1000 w-[80%] sm:w-full">
      {submitForm === "form" ? 
      <Form service={service} changeSubmitForm={setSubmitForm}/>
      :submitForm === "cancel" ? <>
      {onSubmissionSuccess()}
      </>
      :
      <>
        Formulario Enviado
        <button onClick={submited}>OK</button>
      </>
      }
    </div>
  )
}
