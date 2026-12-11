import "./Conditions.css";

export default function Conditions({ condition, onSetCondition, onOpenModal }) {
  return (
    <section className="Conditions">
      <section className="conditions-tooltip-row">
        <span className="info-icon conditions-info-icon" onClick={onOpenModal}>
          ?
        </span>
      </section>

      <section className="conditions-buttons">
        <button
          className={`condition-button ${condition === "Dry" ? "active" : ""}`}
          onClick={() => onSetCondition("Dry")}
        >
          <img className="condition-icon" src="/weather_symbols_sunny.png" />
        </button>
        <button
          className={`condition-button ${condition === "Sand" ? "active" : ""}`}
          onClick={() => onSetCondition("Sand")}
        >
          <img
            className="condition-icon condition-icon-sand"
            src="/heap-of-sand.png"
          />
        </button>
        <button
          className={`condition-button ${condition === "Wet" ? "active" : ""}`}
          onClick={() => onSetCondition("Wet")}
        >
          <img className="condition-icon" src="/weather_symbols_rain.png" />
        </button>
        <button
          className={`condition-button ${condition === "Snow" ? "active" : ""}`}
          onClick={() => onSetCondition("Snow")}
        >
          <img className="condition-icon" src="/weather_symbols_snow.png" />
        </button>
        <button
          className={`condition-button ${condition === "Ice" ? "active" : ""}`}
          onClick={() => onSetCondition("Ice")}
        >
          <img className="condition-icon" src="/A-32.png" />
        </button>
      </section>
    </section>
  );
}
