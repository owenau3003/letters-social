import { Link } from "react-router-dom";
import MapView from "../components/MapView";

export default function MapPage({
  selectedLocation,
  onChooseLocation,
  onUseLocationAndCreate
}) {
  return (
    <section className="map-panel glass-card" aria-label="Trang Bản đồ cộng đồng">
      <div className="map-panel-head">
        <div>
          <h1>🗺️ Bản đồ cộng đồng Letters Social</h1>
          <p>
            Nhấn trực tiếp lên bản đồ hoặc dùng ô <strong>Tìm địa điểm</strong>{" "}
            (Mapbox Geocoder) để chọn tọa độ check-in cho bài viết.
          </p>
        </div>
        <Link to="/" className="profile-secondary-btn spa-link-btn">
          ← Bảng tin
        </Link>
      </div>

      <MapView onLocationChange={onChooseLocation} />

      <div className="map-location-bar">
        {selectedLocation ? (
          <>
            <p className="map-coords-text">
              📍 Đã chọn:{" "}
              <strong>
                {selectedLocation.lat.toFixed(5)},{" "}
                {selectedLocation.lng.toFixed(5)}
              </strong>
              {selectedLocation.placeName
                ? ` — ${selectedLocation.placeName}`
                : ""}
            </p>
            <div className="spa-banner-actions">
              <button
                type="button"
                className="btn-tet btn-tet-sm"
                onClick={() => onUseLocationAndCreate(selectedLocation)}
              >
                📌 Gắn vị trí & sang Đăng bài
              </button>
              <Link to="/create" className="profile-secondary-btn spa-link-btn">
                ✍️ Đi tới /create
              </Link>
            </div>
          </>
        ) : (
          <p className="map-coords-text">
            Nhấn bản đồ hoặc tìm địa điểm để chọn vị trí. Vị trí đã chọn sẽ tự
            được giữ trong State của App khi bạn chuyển sang{" "}
            <Link to="/create" className="spa-inline-link">
              /create
            </Link>
            .
          </p>
        )}
      </div>
    </section>
  );
}
