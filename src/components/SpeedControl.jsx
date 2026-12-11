import { useState } from "react";
import { convertSpeed } from "../unitConversion";
import "./InputControls.css";

function formatUnitValue(value) {
  return Number(value.toFixed(3));
}

export default function SpeedControl({
  debugMode,
  speedFromGPS,
  activeSpeed,
  speed,
  units,
  t,
  speedGPS,
  onSetSpeed,
  onSetSpeedFromGPS,
  onOpenInclineModal,
}) {
  const [isFocusedSpeed, setIsFocusedSpeed] = useState(false);

  return (
    <>
      <div className="gps-controls">
        {debugMode && (
          <button
            type="button"
            className="gps-toggle"
            aria-pressed={speedFromGPS}
            onClick={() => {
              const nextGPS = !speedFromGPS;
              onSetSpeedFromGPS(nextGPS);
              if (nextGPS && typeof speedGPS === "number") {
                onSetSpeed(speedGPS);
              }
            }}
          >
            {speedFromGPS ? "GPS ✓" : "GPS ✗"}
          </button>
        )}
        <span className="info-icon" onClick={onOpenInclineModal}>
          ?
        </span>
      </div>

      {debugMode && (
        <section className="incline">
          <span>
            {t.speed}: [{units.speed}]
          </span>
          <input
            type="range"
            min="0"
            max={formatUnitValue(convertSpeed(160, "km/h", units.speed))}
            step="any"
            value={formatUnitValue(
              convertSpeed(
                speedFromGPS ? activeSpeed : speed,
                "km/h",
                units.speed,
              ),
            )}
            onChange={(event) => {
              onSetSpeed(
                convertSpeed(Number(event.target.value), units.speed, "km/h"),
              );
              onSetSpeedFromGPS(false);
            }}
          />
          <input
            type={isFocusedSpeed ? "number" : "text"}
            value={
              isFocusedSpeed
                ? formatUnitValue(
                    convertSpeed(
                      speedFromGPS ? activeSpeed : speed,
                      "km/h",
                      units.speed,
                    ),
                  )
                : `${formatUnitValue(
                    convertSpeed(
                      speedFromGPS ? activeSpeed : speed,
                      "km/h",
                      units.speed,
                    ),
                  )} ${units.speed}`
            }
            onFocus={() => setIsFocusedSpeed(true)}
            onBlur={() => setIsFocusedSpeed(false)}
            onChange={(event) => {
              onSetSpeed(
                convertSpeed(Number(event.target.value), units.speed, "km/h"),
              );
              onSetSpeedFromGPS(false);
            }}
          />
        </section>
      )}
    </>
  );
}
