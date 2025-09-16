import { CarouselComponent } from "./carousel"

export const Service = () => {

    

    return (
    <div className="p-6 pt-5">
        <h1 className="text-[#4B2E2B] font-bold text-2xl sm:text-3xl pt-6">Nossos Serviços</h1>
        <section className="md:w-[96%] m-auto pl-2">
            <CarouselComponent />
        </section>
    </div>
  )
}
