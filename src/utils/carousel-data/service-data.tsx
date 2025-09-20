
import Corte from "@/assets/service-images/corte.png"
import Tratamento from "@/assets/service-images/tratamento.png"
import Coloracao from "@/assets/service-images/coloracao.png"
import TrancaMasculina from "@/assets/service-images/tranca-nago-masculina.png"
import Trancas from "@/assets/service-images/trancas.png"
import Boxbraids from "@/assets/service-images/boxbraids.png"
import Dreads from "@/assets/service-images/dreads-masculino.png"
import MegaHair from "@/assets/service-images/mega-hair.png"
import Penteados from "@/assets/service-images/penteados.png"
import Infantil from "@/assets/service-images/infantil.png"
import Outros from "@/assets/service-images/outros.png"

export const serviceData = () => {
    const data = [
        {
            text: "Corte",
            link: "corte",
            image: Corte
        },
        {
            text: "Tratamento Capilar",
            link: "tratamento",
            image: Tratamento
        },
        {
            text: "Coloração",
            link: "coloracao",
            image: Coloracao
        },
        {
            text: "Trança Nagô Masculina",
            link: "trancaNagoMasculina",
            image: TrancaMasculina
        },
        {
            text: "Tranças Femininas",
            link: "trancas",
            image: Trancas
        },
        {
            text: "Tranças Boxbraids",
            link: "boxbraids",
            image: Boxbraids
        },
        {
            text: "Dreads",
            link: "dreads",
            image: Dreads
        },
        {
            text: "Penteados",
            link: "penteados",
            image: Penteados
        },
        {
            text: "MegaHair",
            link: "megahair",
            image: MegaHair
        },
        {
            text: "Infantil",
            link: "infantil",
            image: Infantil
        },
        {
            text: "Outros Estilos",
            link: "outros",
            image: Outros
        },
    ]

    return data

}
