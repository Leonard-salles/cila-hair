import { useParams } from 'react-router-dom';

export const Agendamento = () => {

  const { service } = useParams()

  return (
    <div>agendamento - {service}</div>
  )
}