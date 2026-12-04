import { useEffect, useState } from "react";
import { Geolocation } from "@capacitor/geolocation";
import { convertSpeed } from "./unitConversion";

export function useSpeedTracker() {
  const [speed, setSpeed] = useState(0);
  const [status, setStatus] = useState("Initializing GPS...");

  useEffect(() => {
    let watchId = null;

    const initGeolocation = async () => {
      try {
        const permission = await Geolocation.requestPermissions();
        if (permission.location !== "granted") {
          setStatus("Location permission denied");
          return;
        }

        setStatus("Watching position...");

        watchId = await Geolocation.watchPosition(
          {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 100,
            interval: 100,
            minimumUpdateInterval: 1000,
          },
          (position, err) => {
            if (err) {
              console.error("GPS Error:", err);
              setStatus(`Error: ${err.message}`);
              return;
            }

            if (position) {
              const speedNormal = position.coords.speed ?? 0;
              // position.coords.speed is in m/s, so convert to km/h
              const speedKmh = speedNormal > 0 ? speedNormal * 3.6 : 0;
              setSpeed(speedKmh);
            }
          },
        );
      } catch (error) {
        console.error("Geolocation setup failed:", error);
        setStatus(`Failed: ${error.message}`);
      }
    };

    initGeolocation();

    return () => {
      if (watchId) {
        Geolocation.clearWatch({ id: watchId });
      }
    };
  }, []);
  return { speed, speedGPS: speed, status };
}

export function SpeedKm_h() {
  const { speed } = useSpeedTracker();
  return speed.toFixed(1);
}

export function SpeedTracker({ speedUnit = "km/h", showStatus = true }) {
  const { speed, status } = useSpeedTracker();
  return (
    <section>
      {showStatus && <p>GPS Status: {status}</p>}
      <h2>
        {convertSpeed(speed, "km/h", speedUnit).toFixed(1)} {speedUnit}
      </h2>
    </section>
  );
}
