import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet"
import { type LatLngExpression } from 'leaflet';

import 'leaflet/dist/leaflet.css';


export const Map = () => {

    const localizacao: LatLngExpression = [ -23.4507428, -46.5353328]

    return (
        <div className='basis-1/2'>

            <MapContainer
                center={localizacao}
                zoom={25}
                scrollWheelZoom={true}
                className="h-[250px] sm:h-[400px] xl:h-[500px] w-full rounded-sm"
            >

                <TileLayer
                    // url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"

                    attribution='&copy; <a href="https://carto.comapContainer'

                />
                <Marker position={localizacao}>
                    <Popup>Avenida Salgado Filho, 1562 - Sala 16</Popup>
                </Marker>
            </MapContainer>

        </div >
    )
}
