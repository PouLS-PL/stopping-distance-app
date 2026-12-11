import { convertIncline } from "../unitConversion";
import "./InputControls.css";

function formatUnitValue(value) {
  return Number(value.toFixed(3));
}

export default function InclinePresets({ incline, units, onSetIncline }) {
  const buttonOptions = [-15, -10, -7, 0, 6, 8, 15];

  return (
    <section className="incline-presets">
      <section className="road-signs">
        <img src="/A-22.png" />
        <img src="/A-23.png" />
      </section>
      <section className="inclineQuickButtons">
        {buttonOptions.map((num) => (
          <button
            key={num}
            data-incline={num}
            onClick={() => onSetIncline(num)}
            className={`InclineButton_${incline === num ? "active" : ""}`}
          >
            {formatUnitValue(convertIncline(num, "%", units.incline))}
            {units.incline}
          </button>
        ))}
      </section>
    </section>
  );
}
