
import { useEffect, useRef } from 'react';

interface SimpleMapProps {
  address: string;
  className?: string;
}

const SimpleMap = ({ address, className = "w-full h-48 rounded-lg" }: SimpleMapProps) => {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    // Criar um iframe simples do OpenStreetMap
    const encodedAddress = encodeURIComponent(address);
    const mapHTML = `
      <iframe
        width="100%"
        height="100%"
        frameborder="0"
        scrolling="no"
        marginheight="0"
        marginwidth="0"
        src="https://www.openstreetmap.org/export/embed.html?bbox=-48.6264,-1.5126,-48.6164,-1.5026&layer=mapnik&marker=-1.5076,-48.6214"
        style="border: 0; border-radius: 8px;"
      ></iframe>
    `;

    mapRef.current.innerHTML = mapHTML;
  }, [address]);

  return (
    <div className={className}>
      <div ref={mapRef} className="w-full h-full bg-gray-200 rounded-lg flex items-center justify-center">
        <div className="text-center p-4">
          <div className="w-8 h-8 bg-red-500 rounded-full mx-auto mb-2 flex items-center justify-center">
            <div className="w-3 h-3 bg-white rounded-full"></div>
          </div>
          <p className="text-sm text-gray-600">{address}</p>
        </div>
      </div>
    </div>
  );
};

export default SimpleMap;
