import "./DistanceData.css";
import { SpeedTracker } from "./SpeedMeasurement";

export default function DistanceData({ message, speedUnit, showStatus }) {
  return (
    <section className="distance-data">
      <h1>
        <strong>{message || "Click the button"}</strong>
      </h1>
      <SpeedTracker speedUnit={speedUnit} showStatus={showStatus} />
    </section>
  );
}
