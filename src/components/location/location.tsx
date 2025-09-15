import { Map } from "./map"
import { Contacts } from "./contacts"

export const Location = () => {
  return (
    <div className="mt-10 mb-15 pl-6 pr-6">
        <h1 className="text-[#4B2E2B] font-bold text-2xl sm:text-3xl pt-4 mb-6">Venha nos fazer uma visita!!!</h1>
        <main className="flex gap-10 flex-col md:flex-row">
            <Map />
            <Contacts />
        </main>
    </div>
  )
}
