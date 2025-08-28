
import React, { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import siteConfig from "@/config/siteConfig";

const DomainMap = () => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [mapboxToken, setMapboxToken] = useState<string>('');

  useEffect(() => {
    if (!mapContainer.current || map.current) return;

    // Function to initialize the map
    const initializeMap = (token: string) => {
      mapboxgl.accessToken = token;
      
      map.current = new mapboxgl.Map({
        container: mapContainer.current!,
        style: 'mapbox://styles/mapbox/outdoors-v12',
        center: [siteConfig.location.coordinates.lng, siteConfig.location.coordinates.lat], // Coordonnées du projet
        zoom: 9
      });

      map.current.addControl(new mapboxgl.NavigationControl(), 'top-right');

      map.current.on('load', () => {
        if (!map.current) return;

        // Add marker for main location
        new mapboxgl.Marker({ color: '#738c4a' })
          .setLngLat([siteConfig.location.coordinates.lng, siteConfig.location.coordinates.lat])
          .setPopup(new mapboxgl.Popup().setHTML(`<h3>${siteConfig.projectShortName}</h3><p>${siteConfig.location.city}, ${siteConfig.location.department} (${siteConfig.location.departmentNumber})</p>`))
          .addTo(map.current);

        // Add markers for nearby attractions
        const attractions = [
          { name: "Toulon", coordinates: [5.9306, 43.1242] as [number, number], distance: "10 min" },
          { name: "Sanary-sur-Mer", coordinates: [5.8000, 43.1191] as [number, number], distance: "5 min" },
          { name: "Bandol", coordinates: [5.7536, 43.1352] as [number, number], distance: "8 min" },
          { name: "Cassis et les Calanques", coordinates: [5.5386, 43.2148] as [number, number], distance: "25 km" },
          { name: "Marseille", coordinates: [5.3698, 43.2965] as [number, number], distance: "50 km" }
        ];

        attractions.forEach(attraction => {
          new mapboxgl.Marker({ color: '#c18e4e', scale: 0.8 })
            .setLngLat(attraction.coordinates)
            .setPopup(new mapboxgl.Popup().setHTML(`<h3>${attraction.name}</h3><p>${attraction.distance}</p>`))
            .addTo(map.current!);
        });

        // Add markers for accessibility points
        const accessPoints = [
          { name: "Aéroport Marseille Provence", coordinates: [5.2145, 43.4393] as [number, number], info: "60 km (45 min)" },
          { name: "Gare TGV Toulon", coordinates: [5.9306, 43.1242] as [number, number], info: "12 km (15 min)" },
          { name: "Autoroute A50", coordinates: [5.8497, 43.1389] as [number, number], info: "5 km" }
        ];

        accessPoints.forEach(point => {
          new mapboxgl.Marker({ color: '#dcc294', scale: 0.8 })
            .setLngLat(point.coordinates)
            .setPopup(new mapboxgl.Popup().setHTML(`<h3>${point.name}</h3><p>${point.info}</p>`))
            .addTo(map.current!);
        });
      });
    };

    // Ask user for Mapbox token
    const userToken = prompt("Veuillez entrer votre token Mapbox public (créez un compte sur mapbox.com pour l'obtenir):");
    if (userToken) {
      setMapboxToken(userToken);
      initializeMap(userToken);
    }

    return () => {
      if (map.current) {
        map.current.remove();
      }
    };
  }, [mapboxToken]);

  if (!mapboxToken) {
    return (
      <div className="h-48 rounded-md flex flex-col items-center justify-center bg-cream-50 p-4 text-center">
        <p className="text-olive-700 mb-2">Carte interactive nécessite un token Mapbox</p>
        <button 
          onClick={() => {
            const token = prompt("Veuillez entrer votre token Mapbox public:");
            if (token) setMapboxToken(token);
          }}
          className="px-4 py-2 bg-olive-600 text-white rounded hover:bg-olive-700"
        >
          Entrer un token Mapbox
        </button>
      </div>
    );
  }

  return (
    <div ref={mapContainer} className="h-48 rounded-md" />
  );
};

export default DomainMap;
