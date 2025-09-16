import { useParams } from 'react-router-dom';

import bgImage from "@/assets/images/bg-image-scheduling.png"

export const Agendamento = () => {

  const { service } = useParams()

  return (
    <div className="flex h-[80dvh] items-center md:pr-[5%]">
      <section 
        className='relative w-full h-[50dvh] lg:h-[50dvh] xl:h-[70dvh] md:rounded-br-full md:rounded-tr-full bg-gradient-to-r from-[#8B5E3C] to-[#D2B48C]'
        >
        <img 
          src={bgImage} 
          alt="" 
          className='hidden xl:block  xl:absolute bottom-0'
        />
        <form 
          className='w-full h-full flex justify-center'
        >
          
        </form>

      </section>
    </div>
  )
}