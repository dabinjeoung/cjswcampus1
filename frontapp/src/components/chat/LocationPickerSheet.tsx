import { useState } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import { X, MapPin } from "lucide-react";

// Vite bundles Leaflet's default marker asset paths incorrectly unless remapped explicitly.
delete (L.Icon.Default.prototype as unknown as { _getIconUrl?: unknown })._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const DEFAULT_CENTER: [number, number] = [37.4841, 126.9294];

interface Location {
  lat: number;
  lng: number;
}

interface LocationPickerSheetProps {
  onPick: (location: Location & { label: string }) => void;
  onClose: () => void;
}

function ClickCapture({ onPick }: { onPick: (latlng: Location) => void }) {
  useMapEvents({
    click(e) {
      onPick(e.latlng);
    },
  });
  return null;
}

export function LocationPickerSheet({ onPick, onClose }: LocationPickerSheetProps) {
  const [picked, setPicked] = useState<Location | null>(null);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center" role="dialog" aria-modal="true">
      <button
        type="button"
        aria-label="닫기"
        onClick={onClose}
        className="absolute inset-0 bg-black/50"
      />
      <div className="relative flex h-[80svh] w-full max-w-[480px] flex-col rounded-t-2xl bg-card shadow-lg">
        <div className="flex items-center justify-between border-b border-zinc-200 px-4 py-3 dark:border-zinc-700">
          <p className="text-base font-semibold text-ink">위치 보내기</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="flex size-9 items-center justify-center rounded-full text-zinc-400 hover:bg-zinc-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-point-500 dark:hover:bg-zinc-800"
          >
            <X aria-hidden size={18} />
          </button>
        </div>

        <div className="relative flex-1">
          <MapContainer center={DEFAULT_CENTER} zoom={15} className="h-full w-full">
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />
            <ClickCapture onPick={setPicked} />
            {picked ? <Marker position={[picked.lat, picked.lng]} /> : null}
          </MapContainer>
          {!picked ? (
            <div className="pointer-events-none absolute inset-x-0 top-3 flex justify-center">
              <span className="rounded-full bg-black/60 px-3 py-1.5 text-base font-medium text-white">
                지도를 눌러 위치를 선택하세요
              </span>
            </div>
          ) : null}
        </div>

        <div
          className="flex items-center gap-2 p-4"
          style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 1rem)" }}
        >
          <button
            type="button"
            disabled={!picked}
            onClick={() => {
              if (!picked) return;
              onPick({
                ...picked,
                label: `선택한 위치 (${picked.lat.toFixed(4)}, ${picked.lng.toFixed(4)})`,
              });
            }}
            className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-point-600 text-base font-semibold text-white transition-colors hover:bg-point-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-point-500 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <MapPin aria-hidden size={16} strokeWidth={2} />
            이 위치로 보내기
          </button>
        </div>
      </div>
    </div>
  );
}
