import { useState } from "react";
import { convertIncline } from "../unitConversion";
import "./InputControls.css";

function formatUnitValue(value) {
  return Number(value.toFixed(3));
}

export default function InclineControl({ incline, units, t, onSetIncline }) {
  const [isFocusedIncline, setIsFocusedIncline] = useState(false);

  return (
    <section className="incline">
      <span>
        {t.incline} [{units.incline}]
      </span>
      <input
        type="range"
        min={formatUnitValue(convertIncline(-15, "%", units.incline))}
        max={formatUnitValue(convertIncline(15, "%", units.incline))}
        step="any"
        value={formatUnitValue(convertIncline(incline, "%", units.incline))}
        onChange={(event) =>
          onSetIncline(
            convertIncline(Number(event.target.value), units.incline, "%"),
          )
        }
      />
      <input
        type={isFocusedIncline ? "number" : "text"}
        value={
          isFocusedIncline
            ? formatUnitValue(convertIncline(incline, "%", units.incline))
            : `${formatUnitValue(convertIncline(incline, "%", units.incline))}${units.incline}`
        }
        onFocus={() => setIsFocusedIncline(true)}
        onBlur={() => setIsFocusedIncline(false)}
        onChange={(event) =>
          onSetIncline(
            convertIncline(Number(event.target.value), units.incline, "%"),
          )
        }
      />
    </section>
  );
}
