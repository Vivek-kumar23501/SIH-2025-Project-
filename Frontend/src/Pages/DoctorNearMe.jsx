import React, { useState, useEffect, useRef } from "react";
import { MapPin, Search, Navigation, Heart, User, Phone } from "lucide-react";

const NearbyDoctorsFinder = () => {
  const [inputAddress, setInputAddress] = useState("");
  const [userAddress, setUserAddress] = useState("Not detected yet...");
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [leafletLoaded, setLeafletLoaded] = useState(false);

  const mapRef = useRef(null);
  const leafletMapRef = useRef(null);
  const markersRef = useRef([]);

  // Load Leaflet
  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    document.head.appendChild(link);

    const script = document.createElement("script");
    script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    script.onload = () => setLeafletLoaded(true);
    document.head.appendChild(script);

    return () => {
      if (leafletMapRef.current) {
        leafletMapRef.current.remove();
        leafletMapRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (leafletLoaded && mapRef.current && !leafletMapRef.current && window.L) {
      const L = window.L;
      leafletMapRef.current = L.map(mapRef.current).setView([20.5937, 78.9629], 5);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: "© OpenStreetMap contributors",
      }).addTo(leafletMapRef.current);
    }
  }, [leafletLoaded]);

  const clearMarkers = () => {
    markersRef.current.forEach((marker) => leafletMapRef.current.removeLayer(marker));
    markersRef.current = [];
  };

  const fetchNearByDoctors = async (lat, lon) => {
    if (!leafletLoaded || !window.L) return;
    const L = window.L;

    leafletMapRef.current.setView([lat, lon], 15);
    clearMarkers();

    const userMarker = L.marker([lat, lon])
      .addTo(leafletMapRef.current)
      .bindPopup(`<b>Selected Location</b>`)
      .openPopup();
    markersRef.current.push(userMarker);

    const query = `
      [out:json];
      (
        node["amenity"="doctors"](around:5000,${lat},${lon});
        node["amenity"="hospital"](around:5000,${lat},${lon});
        node["amenity"="clinic"](around:5000,${lat},${lon});
      );
      out body;
    `;

    const res = await fetch("https://overpass-api.de/api/interpreter?data=" + encodeURIComponent(query));
    const data = await res.json();

    if (!data.elements?.length) {
      setDoctors([]);
      setLoading(false);
      return;
    }

    const sortedDoctors = data.elements
      .map((place) => ({
        id: place.id,
        name: place.tags?.name || "Unnamed Doctor / Clinic",
        lat: place.lat,
        lon: place.lon,
        distance: leafletMapRef.current.distance(L.latLng(lat, lon), L.latLng(place.lat, place.lon)) / 1000,
        speciality:
          place.tags?.["healthcare:speciality"] ||
          place.tags?.speciality ||
          place.tags?.healthcare ||
          "General Doctor",
        address: "Loading address...",
        phone: place.tags?.phone || place.tags?.["contact:phone"] || null,
      }))
      .sort((a, b) => a.distance - b.distance);

    setDoctors(sortedDoctors);
    setLoading(false);

    sortedDoctors.forEach(async (doctor) => {
      const marker = L.marker([doctor.lat, doctor.lon])
        .addTo(leafletMapRef.current)
        .bindPopup(`<b>${doctor.name}</b><br>${doctor.distance.toFixed(2)} km<br>${doctor.speciality}<br>Loading...`);
      markersRef.current.push(marker);

      const rev = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${doctor.lat}&lon=${doctor.lon}`
      );
      const revData = await rev.json();
      const fullAddress = revData.display_name || "Address not available";

      setDoctors((prev) => prev.map((d) => (d.id === doctor.id ? { ...d, address: fullAddress } : d)));

      marker.setPopupContent(
        `<b>${doctor.name}</b><br>${doctor.distance.toFixed(2)} km<br>${doctor.speciality}<br>${fullAddress}`
      );
    });
  };

  const fetchByCurrentLocation = () => {
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;

        const res = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`
        );
        const data = await res.json();
        setUserAddress(data.display_name);

        fetchNearByDoctors(lat, lon);
      },
      () => {
        alert("Location Permission Denied");
        setLoading(false);
      }
    );
  };

  const fetchByAddressInput = async () => {
    if (!inputAddress.trim()) return alert("Enter a location first");
    setLoading(true);

    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(inputAddress)}&format=json&limit=1`
    );
    const data = await res.json();
    if (!data.length) {
      setLoading(false);
      return alert("Invalid Location, try again!");
    }

    const lat = data[0].lat;
    const lon = data[0].lon;

    setUserAddress(data[0].display_name);
    fetchNearByDoctors(lat, lon);
  };

  return (
    <div className="min-h-screen bg-[#e0f7fa] p-4 md:p-8">
      <div className="max-w-7xl mx-auto mt-12">

        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 mx-auto bg-gradient-to-br from-[#00acc1] to-[#00796b] rounded-2xl shadow-lg flex items-center justify-center mb-4">
            <Heart className="text-white w-10 h-10" />
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-[#004d40] mb-2">
            Find Nearby Healthcare
          </h1>
          <p className="text-[#004d40]/80 text-base md:text-lg">
            Discover doctors, clinics & hospitals near you instantly
          </p>
        </div>

        {/* Search */}
        <div className="bg-white rounded-2xl shadow-xl p-4 md:p-6 mb-6 border border-[#00acc1]/30">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00796b] w-5 h-5" />
              <input
                className="w-full pl-10 pr-4 py-3 border-2 border-[#00acc1]/40 rounded-xl bg-white focus:ring-2 focus:ring-[#00acc1] transition text-[#004d40] text-sm sm:text-base"
                placeholder="Enter city, area, landmark..."
                value={inputAddress}
                onChange={(e) => setInputAddress(e.target.value)}
              />
            </div>

            <button
              onClick={fetchByAddressInput}
              className="w-full sm:w-auto px-6 py-3 font-semibold bg-gradient-to-r from-[#0097a7] to-[#00796b] text-white rounded-xl shadow-md hover:shadow-xl transition hover:scale-105 flex items-center justify-center gap-2"
            >
              <Search className="w-4 h-4" /> Search
            </button>

            <button
              onClick={fetchByCurrentLocation}
              className="w-full sm:w-auto px-6 py-3 font-semibold bg-gradient-to-r from-[#00acc1] to-[#00796b] text-white rounded-xl shadow-md hover:shadow-xl transition hover:scale-105 flex items-center justify-center gap-2"
            >
              <MapPin className="w-4 h-4" /> {loading ? "Locating..." : "My Location"}
            </button>
          </div>
        </div>

        {/* Current Location */}
        <div className="bg-gradient-to-r from-[#00bcd4] to-[#00838f] shadow-lg p-4 rounded-2xl border border-[#00acc1] mb-6">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="bg-white/20 p-2 rounded-xl">
              <MapPin className="text-white w-5 h-5" />
            </div>
            <div className="flex-1 min-w-[150px]">
              <p className="text-white opacity-80 text-sm">Current Location</p>
              <p className="text-white font-semibold text-sm md:text-lg break-words">{userAddress}</p>
            </div>
          </div>
        </div>

        {/* Doctors */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 mb-8">
          {doctors.map((d, i) => (
            <div key={d.id} className="bg-white rounded-2xl p-4 md:p-6 border border-[#00acc1]/40 hover:border-[#00acc1] shadow-md hover:shadow-2xl transition hover:-translate-y-1">
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-2 flex-1 flex-wrap">
                  <div className="bg-gradient-to-br from-[#00acc1] to-[#00796b] p-2 rounded-lg">
                    <User className="text-white w-4 h-4 md:w-5 md:h-5" />
                  </div>
                  <h3 className="font-bold text-[#004d40] text-sm md:text-lg">{d.name}</h3>
                </div>
                <span className="bg-[#00acc1]/15 border border-[#00acc1] px-3 py-1 rounded-full font-semibold text-[#00695c] text-xs md:text-sm">
                  #{i + 1}
                </span>
              </div>

              <span className="inline-flex items-center gap-2 bg-[#00796b]/10 text-[#00695c] px-3 py-1 rounded-full text-xs md:text-sm font-semibold mb-3">
                <Heart className="w-3 h-3 md:w-4 md:h-4" /> {d.speciality}
              </span>

              <div className="space-y-2 text-[#004d40] text-sm md:text-base">
                <p><Navigation className="inline-block mr-1 text-[#00796b]" /> <b>{d.distance.toFixed(2)} km</b> away</p>
                <p><MapPin className="inline-block mr-1 text-[#00796b]" /> {d.address}</p>
                {d.phone && (
                  <p>
                    <Phone className="inline-block mr-1 text-[#00796b]" />
                    <a href={`tel:${d.phone}`} className="text-[#00796b] font-semibold hover:underline">{d.phone}</a>
                  </p>
                )}
              </div>

              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${d.lat},${d.lon}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block mt-4 text-center bg-gradient-to-r from-[#0097a7] to-[#00796b] text-white px-4 py-2 rounded-xl font-semibold shadow-md hover:shadow-xl transition"
              >
                Get Directions
              </a>
            </div>
          ))}
        </div>

        {/* Map */}
        <h2 className="text-2xl font-bold text-[#004d40] mb-3">Location Map</h2>
        <div ref={mapRef} className="h-[300px] sm:h-[400px] md:h-[500px] w-full rounded-2xl border-4 border-white shadow-2xl mb-8"></div>
      </div>
    </div>
  );
};

export default NearbyDoctorsFinder;
