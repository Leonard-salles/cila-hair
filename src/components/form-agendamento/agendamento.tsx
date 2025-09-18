import { type FormEvent } from "react";
// import { Date } from "../date-component/date";

interface AgendamentoProps {
  service: string;
  onSubmissionSuccess: () => void;
}

export const Agendamento = ({ service, onSubmissionSuccess }: AgendamentoProps ) => {

  // const [date, setDate] = useState()

  const handleSubmit = async(e: FormEvent) => {
    e.preventDefault()
    // console.log(date)
    onSubmissionSuccess()
    console.log(service)
  }

  return (
    <div className="z-1000 w-[80%] sm:w-full">
      <form onSubmit={handleSubmit}>
        {/* <Date 
          dateValue={date}
          changeDate={setDate}
        />
        <button className="" type="submit"> 
          enviar
        </button> */}
      </form>
    </div>
  )
}
