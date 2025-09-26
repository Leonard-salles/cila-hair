import { useEffect, useState } from "react"

import { gerarUsuarios } from "@/utils/agendation-data/agendation"

export const AdminPage = () => {

  const [agendameto, setAgendamento] = useState<any>()

  useEffect(() => {
    setAgendamento(gerarUsuarios(25))
    console.log(gerarUsuarios(25))
    console.log(agendameto)
  }, [])

  return (
    <div>
      
    </div>
  )
}
