import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

function MapView() {

    const properties = [
        {
            title: "2BHK Apartment",
            price: "₹45L",
            position: [17.385, 78.486],
            image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267"
        },
        {
            title: "Luxury Villa",
            price: "₹2.5Cr",
            position: [17.39, 78.48],
            image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
        }
    ];

    // 🔴 Custom PIN (emoji marker)
    const pinIcon = new L.DivIcon({
        html: `<div style="font-size:30px;">📍</div>`,
        className: "", // remove default styles
        iconSize: [30, 30],
        iconAnchor: [15, 30]
    });

    return (
        <MapContainer
            center={[17.385, 78.486]}
            zoom={10}
            style={{ height: "500px", width: "100%" }}
        >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

            {properties.map((prop, index) => (
                <Marker key={index} position={prop.position} icon={pinIcon}>
                    <Popup>
                        <div style={{ textAlign: "center" }}>
                            <h3>{prop.title}</h3>
                            <p>{prop.price}</p>
                            <img src={prop.image} alt="property" width="150" />
                        </div>
                    </Popup>
                </Marker>
            ))}
        </MapContainer>
    );
}

export default MapView;