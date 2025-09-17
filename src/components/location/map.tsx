import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet"
import { type LatLngExpression } from 'leaflet';
import L from 'leaflet'; // Importe a biblioteca Leaflet
import 'leaflet/dist/leaflet.css';

// Importe as imagens do ícone diretamente
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import iconShadowUrl from 'leaflet/dist/images/marker-shadow.png';

export const Map = () => { 

    const customIcon = L.icon({
        iconUrl: iconUrl,
        shadowUrl: iconShadowUrl,
        iconSize: [25, 41], // O tamanho do ícone
        iconAnchor: [12, 41], // O ponto que "ancora" o ícone
        popupAnchor: [1, -34], // O ponto onde o popup se abre
    });
    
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
                <Marker position={localizacao} icon={customIcon}>
                    <Popup>Avenida Salgado Filho, 1562 - Sala 16</Popup>
                </Marker>
            </MapContainer>

        </div >
    )
}
