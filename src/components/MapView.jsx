import { useEffect, useRef } from "react";
import * as mapboxgl from "mapbox-gl/esm";
import "mapbox-gl/dist/mapbox-gl.css";
import MapboxGeocoder from "@mapbox/mapbox-gl-geocoder";
import "@mapbox/mapbox-gl-geocoder/dist/mapbox-gl-geocoder.css";

const HCM = [106.7009, 10.7769]; // [longitude, latitude]

function MapView({ onLocationChange }) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const callbackRef = useRef(onLocationChange);

  const rawToken = (import.meta.env.VITE_MAPBOX_TOKEN || "").trim();
  const token =
    rawToken && !rawToken.includes("DAN_TOKEN") ? rawToken : "";

  useEffect(() => {
    callbackRef.current = onLocationChange;
  }, [onLocationChange]);

  useEffect(() => {
    if (!token || !containerRef.current) return;

    const map = new mapboxgl.Map({
      accessToken: token,
      container: containerRef.current,
      style: "mapbox://styles/mapbox/streets-v12",
      center: HCM,
      zoom: 11
    });
    mapRef.current = map;
    map.addControl(new mapboxgl.NavigationControl());

    const marker = new mapboxgl.Marker({ color: "#e63946" })
      .setLngLat(HCM)
      .addTo(map);
    markerRef.current = marker;

    // Bài 4 (Buổi 9): Tìm kiếm địa điểm bằng Mapbox Geocoder (đặt SAU khi đã tạo marker)
    const geocoder = new MapboxGeocoder({
      accessToken: token,
      mapboxgl,
      marker: false,
      placeholder: "Tìm địa điểm..."
    });
    map.addControl(geocoder, "top-left");

    function handleGeocodeResult(event) {
      const center = event?.result?.center;
      if (!Array.isArray(center) || center.length < 2) return;
      const [lng, lat] = center;
      const placeName = event?.result?.place_name || "";
      marker.setLngLat([lng, lat]);
      callbackRef.current?.({ lng, lat, placeName });
    }
    geocoder.on("result", handleGeocodeResult);

    function selectPoint(event) {
      const { lng, lat } = event.lngLat;
      marker.setLngLat([lng, lat]);
      callbackRef.current?.({ lng, lat });
    }
    map.on("click", selectPoint);

    return () => {
      map.off("click", selectPoint);
      geocoder.off("result", handleGeocodeResult);
      marker.remove();
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
  }, [token]);

  if (!token) {
    return (
      <div className="map-token-alert" role="alert">
        <strong>⚠️ Chưa cấu hình VITE_MAPBOX_TOKEN.</strong>
        <p>
          Mở file <code>.env.local</code> ở thư mục gốc dự án, dán Mapbox Public
          Token (bắt đầu bằng <code>pk.</code>) vào{" "}
          <code>VITE_MAPBOX_TOKEN=...</code> rồi khởi động lại{" "}
          <code>npm run dev</code>.
        </p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="map-container"
      aria-label="Bản đồ chọn vị trí"
    />
  );
}

export default MapView;
