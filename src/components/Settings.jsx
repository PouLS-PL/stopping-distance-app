import { useState } from "react";
import Modal from "./Modal";
import {
  convertBrakingForce,
  convertDeceleration,
  convertVehicleMass,
} from "../unitConversion";
import "./Settings.css";

function formatUnitValue(value) {
  return Number(value.toFixed(3));
}

export default function Settings({
  initialDeceleration,
  initialReactionTime,
  initialBrakingForce,
  initialMass,
  initialUseBrakingForce,
  initialDebugMode,
  onSaveAndBack,
  onOpenUnits,
  units,
  t,
}) {
  const [localDeceleration, setLocalDeceleration] =
    useState(initialDeceleration);
  const [localReactionTime, setLocalReactionTime] =
    useState(initialReactionTime);
  const [localBrakingForce, setLocalBrakingForce] =
    useState(initialBrakingForce);
  const [localMass, setLocalMass] = useState(initialMass);
  const [localUseBrakingForce, setLocalUseBrakingForce] = useState(
    initialUseBrakingForce,
  );
  const [localDebugMode, setLocalDebugMode] = useState(initialDebugMode);
  const [activeModal, setActiveModal] = useState(null);

  const handleSaveAndBack = () => {
    onSaveAndBack(
      localDeceleration,
      localReactionTime,
      localBrakingForce,
      localMass,
      localUseBrakingForce,
      localDebugMode,
    );
  };

  const handleOpenUnits = () => {
    onOpenUnits(
      localDeceleration,
      localReactionTime,
      localBrakingForce,
      localMass,
      localUseBrakingForce,
      localDebugMode,
    );
  };

  return (
    <section className="settings">
      <h2>{t.appSettings}</h2>

      <p>
        <label htmlFor="deceleration">
          {t.deceleration} [{units.deceleration}]
        </label>
        <input
          type="number"
          id="deceleration"
          value={formatUnitValue(
            convertDeceleration(localDeceleration, "m/s²", units.deceleration),
          )}
          onChange={(event) =>
            setLocalDeceleration(
              convertDeceleration(
                Number(event.target.value),
                units.deceleration,
                "m/s²",
              ),
            )
          }
        />
        <span
          className="info-icon"
          onClick={() => setActiveModal("deceleration")}
        >
          ?
        </span>
      </p>

      <p>
        <label htmlFor="reactionTime">
          {t.reactionTime} [{units.reactionTime}]
        </label>
        <input
          type="number"
          id="reactionTime"
          value={localReactionTime}
          onChange={(event) => setLocalReactionTime(Number(event.target.value))}
        />
        <span
          className="info-icon"
          onClick={() => setActiveModal("reactionTime")}
        >
          ?
        </span>
      </p>

      <p>
        <input
          type="checkbox"
          id="useBrakingForce"
          checked={localUseBrakingForce}
          onChange={(event) => setLocalUseBrakingForce(event.target.checked)}
        />
        <label htmlFor="useBrakingForce">{t.altCalcMethod}</label>
      </p>

      <p>
        <label htmlFor="brakingForce">
          {t.brakingForce} [{units.brakingForce}]
        </label>
        <input
          type="number"
          id="brakingForce"
          value={formatUnitValue(
            convertBrakingForce(localBrakingForce, "N", units.brakingForce),
          )}
          onChange={(event) =>
            setLocalBrakingForce(
              convertBrakingForce(
                Number(event.target.value),
                units.brakingForce,
                "N",
              ),
            )
          }
        />
        <span
          className="info-icon"
          onClick={() => setActiveModal("brakingForce")}
        >
          ?
        </span>
      </p>

      <p>
        <label htmlFor="mass">
          {t.mass} [{units.mass}]
        </label>
        <input
          type="number"
          id="mass"
          value={formatUnitValue(
            convertVehicleMass(localMass, "kg", units.mass),
          )}
          onChange={(event) =>
            setLocalMass(
              convertVehicleMass(Number(event.target.value), units.mass, "kg"),
            )
          }
        />
        <span className="info-icon" onClick={() => setActiveModal("mass")}>
          ?
        </span>
      </p>

      <p>
        <input
          type="checkbox"
          id="debugMode"
          checked={localDebugMode}
          onChange={(event) => setLocalDebugMode(event.target.checked)}
        />
        <label htmlFor="debugMode">{t.debugMode}</label>
      </p>

      <p>
        <button onClick={handleOpenUnits}>{t.unitsTitle}</button>
      </p>

      <p>
        <button onClick={handleSaveAndBack}>{t.back}</button>
      </p>

      {activeModal === "deceleration" && (
        <Modal onClose={() => setActiveModal(null)}>
          {t.decelerationModal}
        </Modal>
      )}
      {activeModal === "reactionTime" && (
        <Modal onClose={() => setActiveModal(null)}>
          {t.reactionTimeModal}
        </Modal>
      )}
      {activeModal === "brakingForce" && (
        <Modal onClose={() => setActiveModal(null)}>
          {t.brakingForceModal}
        </Modal>
      )}
      {activeModal === "mass" && (
        <Modal onClose={() => setActiveModal(null)}>{t.massModal}</Modal>
      )}
    </section>
  );
}
