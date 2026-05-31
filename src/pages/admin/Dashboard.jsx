
import React, { useEffect, useState, useMemo } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline
} from "react-leaflet";
import L from "leaflet";
import DashboardLayout from "../../layouts/DashboardLayout";
import "leaflet/dist/leaflet.css";

import { isAuthenticated } from "../../services/authService";
import { useNavigate } from "react-router-dom";

import { logEvent } from "../../services/logService";
import { LOG_ACTIONS } from "../../utils/logConstants";



import cameraImg from "@/assets/icons/camera.png";
import radarImg from "@/assets/icons/radar.png";

// 🔹 Icons
const cameraIcon = new L.Icon({
  iconUrl: cameraImg,
  iconSize: [40, 40]
});

const radarIcon = new L.Icon({
  iconUrl: radarImg,
  iconSize: [40, 40]
});

// 🔹 Devices
const initialDevices = [
  { id: 1, type: "camera", lat: 28.6300, lng: 77.2100, status: "online" },
  { id: 2, type: "radar", lat: 28.6250, lng: 77.2250, status: "offline" },
  { id: 3, type: "camera", lat: 28.6150, lng: 77.2350, status: "warning" },
  { id: 4, type: "radar", lat: 28.6000, lng: 77.2300, status: "online" },
  { id: 5, type: "camera", lat: 28.5900, lng: 77.2200, status: "online" },
  { id: 6, type: "radar", lat: 28.5850, lng: 77.2050, status: "warning" },
  { id: 7, type: "camera", lat: 28.5900, lng: 77.1900, status: "offline" },
  { id: 8, type: "radar", lat: 28.6000, lng: 77.1800, status: "online" },
  { id: 9, type: "camera", lat: 28.6150, lng: 77.1750, status: "warning" },
  { id: 10, type: "radar", lat: 28.6250, lng: 77.1850, status: "online" },
  { id: 11, type: "camera", lat: 28.6280, lng: 77.1980, status: "offline" },
  { id: 12, type: "radar", lat: 28.6220, lng: 77.2050, status: "warning" }
];

const Dashboard = () => {
  const navigate = useNavigate();
  const [devices, setDevices] = useState(initialDevices);


  useEffect(() => {
    logEvent(LOG_ACTIONS.PAGE_VISIT, { page: "Dashboard" });
  }, []);

  // 🔐 Auth check
  useEffect(() => {
    if (!isAuthenticated()) {
      navigate("/login");
    }
  }, [navigate]);

  // 🔥 Live movement
  useEffect(() => {
    const interval = setInterval(() => {
      setDevices((prev) =>
        prev.map((d) => ({
          ...d,
          lat: d.lat + (Math.random() - 0.5) * 0.001,
          lng: d.lng + (Math.random() - 0.5) * 0.001
        }))
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getIcon = (type) =>
    type === "camera" ? cameraIcon : radarIcon;

  const pathPositions = devices.map((d) => [d.lat, d.lng]);

  // 📊 Stats
  const stats = useMemo(() => {
    const cameras = devices.filter(d => d.type === "camera");
    const radars = devices.filter(d => d.type === "radar");

    const countStatus = (list, status) =>
      list.filter(
        (d) =>
          d.status &&
          d.status.toLowerCase().trim() === status
      ).length;

    return {
      totalDevices: devices.length,
      totalCamera: cameras.length,
      totalRadar: radars.length,

      onlineCamera: countStatus(cameras, "online"),
      offlineCamera: countStatus(cameras, "offline"),
      warningCamera: countStatus(cameras, "warning"),

      onlineRadar: countStatus(radars, "online"),
      offlineRadar: countStatus(radars, "offline"),
      warningRadar: countStatus(radars, "warning")
    };
  }, [devices]);

  return (
    <DashboardLayout>

      {/* 🔥 MAP */}
      <MapContainer
        center={[28.6139, 77.2090]}
        zoom={13}
        style={{ height: "75vh", width: "100%" }}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <Polyline positions={pathPositions} color="blue" />

        {devices.map((device) => (
          <Marker
            key={device.id}
            position={[device.lat, device.lng]}
            icon={getIcon(device.type)}
          >
            <Popup>
              <b>{device.type.toUpperCase()}</b> <br />
              ID: {device.id} <br />
              Status: <b>{device.status}</b>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* 🔥 FULL STATS BACK */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mt-5">

        <Card title="Total Devices" value={stats.totalDevices} />
        <Card title="Total Cameras" value={stats.totalCamera} />
        <Card title="Total Radars" value={stats.totalRadar} />

        <Card title="Online Cameras" value={stats.onlineCamera} color="text-green-400" />
        <Card title="Offline Cameras" value={stats.offlineCamera} color="text-red-400" />
        <Card title="Warning Cameras" value={stats.warningCamera} color="text-yellow-400" />

        <Card title="Online Radars" value={stats.onlineRadar} color="text-green-400" />
        <Card title="Offline Radars" value={stats.offlineRadar} color="text-red-400" />
        <Card title="Warning Radars" value={stats.warningRadar} color="text-yellow-400" />

      </div>

    </DashboardLayout>
  );
};

// 🔹 Reusable Card Component (Clean code 🔥)
// const Card = ({ title, value, color = "" }) => (
//   <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white p-5 rounded-xl shadow hover:scale-105 transition">
//     <h3 className="text-sm opacity-70">{title}</h3>
//     <p className={`text-2xl font-bold ${color}`}>{value}</p>
//   </div>
// );


const Card = ({ title, value, color = "" }) => (
  <div
    className="p-5 rounded-xl shadow hover:scale-105 transition"
    style={{
      background: "var(--card)",
      color: "var(--text)",
      border: "1px solid var(--border)"
    }}
  >
    <h3 style={{ color: "var(--muted)" }} className="text-sm">
      {title}
    </h3>

    <p className={`text-2xl font-bold ${color}`}>
      {value}
    </p>
  </div>
);


export default Dashboard;