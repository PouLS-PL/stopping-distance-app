import { useEffect, useState } from "react";
import { Capacitor, registerPlugin } from "@capacitor/core";
import { calculateMeasure } from "./stoppingDistance";
import { useSpeedTracker } from "./components/SpeedMeasurement";
import { SaveSettingsToFile, LoadSettingsFromFile } from "./SettingsStorage";
import Units from "./components/Units";
import Settings from "./components/Settings";
import Header from "./components/Header";
import DistanceData from "./components/DistanceData";
import SpeedControl from "./components/SpeedControl";
import InclineControl from "./components/InclineControl";
import InclinePresets from "./components/InclinePresets";
import Conditions from "./components/Conditions";
import Modal from "./components/Modal";
import { DEFAULT_UNITS } from "./unitSettings";
import { translations } from "./translations.jsx";
import { useLocalStorage } from "./components/useLocalStorage";
import "./components/App.css";

const SystemAppearance = registerPlugin("SystemAppearance");

export default function App() {
  const [lang, setLang] = useLocalStorage("appLang", "pl");
  const t = translations[lang];
  const [theme, setTheme] = useLocalStorage("appTheme", "light");
  const isDarkMode = theme === "dark";

  useEffect(() => {
    const statusBarColor = isDarkMode ? "#20242b" : "#ffffff";
    const navigationBarColor = isDarkMode ? "#15171c" : "#f8fafc";

    document.documentElement.dataset.theme = isDarkMode ? "dark" : "light";
    document.documentElement.style.colorScheme = isDarkMode ? "dark" : "light";
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", statusBarColor);

    if (Capacitor.getPlatform() === "android") {
      SystemAppearance.setTheme({
        dark: isDarkMode,
        statusBarColor,
        navigationBarColor,
      }).catch((error) => {
        console.error("Failed to update Android system appearance:", error);
      });
    }
  }, [isDarkMode]);

  const [page, setPage] = useState(1);
  const [condition, setCondition] = useState("Dry");
  const [deceleration, setDeceleration] = useState(8.0);
  const [reactionTime, setReactionTime] = useState(1.35);
  const [brakingForce, setBrakingForce] = useState(0.0);
  const [mass, setMass] = useState(0.0);
  const [message, setMessage] = useState("");
  const [incline, setIncline] = useState(0);
  const [speed, setSpeed] = useState(40);
  const [speedFromGPS, setSpeedFromGPS] = useState(true);
  const [useBrakingForce, setUseBrakingForce] = useState(false);
  const [debugMode, setDebugMode] = useState(true);
  const [units, setUnits] = useState(DEFAULT_UNITS);
  const [activeModal, setActiveModal] = useState(null);

  const { speedGPS } = useSpeedTracker();

  useEffect(() => {
    async function fetchSettings() {
      const savedSettings = await LoadSettingsFromFile();

      if (savedSettings) {
        if (savedSettings.deceleration !== undefined) {
          setDeceleration(savedSettings.deceleration);
        }
        if (savedSettings.reactionTime !== undefined) {
          setReactionTime(savedSettings.reactionTime);
        }
        if (savedSettings.brakingForce !== undefined) {
          setBrakingForce(savedSettings.brakingForce);
        }
        if (savedSettings.mass !== undefined) {
          setMass(savedSettings.mass);
        }
        if (savedSettings.useBrakingForce !== undefined) {
          setUseBrakingForce(savedSettings.useBrakingForce);
        }
        if (savedSettings.debugMode !== undefined) {
          setDebugMode(savedSettings.debugMode);
        }
        if (savedSettings.units) {
          setUnits({ ...DEFAULT_UNITS, ...savedSettings.units });
        }
      }
    }

    fetchSettings();
  }, []);

  const activeSpeed =
    speedFromGPS && typeof speedGPS === "number" ? speedGPS : speed;

  const handleMeasure = () => {
    const currentSpeed =
      speedFromGPS && typeof speedGPS === "number" ? speedGPS : speed;
    const result = calculateMeasure({
      speed: currentSpeed,
      incline,
      deceleration,
      reactionTime,
      condition,
      brakingForce,
      mass,
      useBrakingForce,
      stoppingDistanceUnit: units.stoppingDistance,
    });
    setMessage(result.error || result.message);
  };

  useEffect(() => {
    handleMeasure();
  }, [
    speed,
    speedGPS,
    speedFromGPS,
    incline,
    deceleration,
    reactionTime,
    condition,
    brakingForce,
    mass,
    useBrakingForce,
    units.stoppingDistance,
  ]);

  useEffect(() => {
    if (speedFromGPS && page === 1 && typeof speedGPS === "number") {
      setSpeed(speedGPS);
    }
  }, [speedGPS, speedFromGPS, page]);

  const toggleLanguage = () => {
    setLang(lang === "pl" ? "en" : "pl");
  };

  return (
    <div className="app-shell" data-theme={isDarkMode ? "dark" : "light"}>
      <Header
        lang={lang}
        isDarkMode={isDarkMode}
        t={t}
        onToggleLanguage={toggleLanguage}
        onToggleTheme={() => setTheme(isDarkMode ? "light" : "dark")}
        onToggleSettings={() => setPage(page === 1 ? 2 : 1)}
      />

      <main className="main">
        {page === 1 ? (
          <>
            <DistanceData
              message={message}
              speedUnit={units.speed}
              showStatus={debugMode}
            />

            <section className="input-options">
              <SpeedControl
                debugMode={debugMode}
                speedFromGPS={speedFromGPS}
                activeSpeed={activeSpeed}
                speed={speed}
                units={units}
                t={t}
                speedGPS={speedGPS}
                onSetSpeed={setSpeed}
                onSetSpeedFromGPS={setSpeedFromGPS}
                onOpenInclineModal={() => setActiveModal("incline")}
              />
              <InclineControl
                incline={incline}
                units={units}
                t={t}
                onSetIncline={setIncline}
              />
              <InclinePresets
                incline={incline}
                units={units}
                onSetIncline={setIncline}
              />
              <Conditions
                condition={condition}
                onSetCondition={setCondition}
                onOpenModal={() => setActiveModal("condition")}
              />

              {activeModal === "incline" && (
                <Modal onClose={() => setActiveModal(null)}>
                  {t.inclineModal}
                </Modal>
              )}
              {activeModal === "condition" && (
                <Modal onClose={() => setActiveModal(null)}>
                  {t.surfaceModal}
                </Modal>
              )}
            </section>
          </>
        ) : null}
      </main>

      <footer className="app-footer">
        {page === 2 ? (
          <Settings
            t={t}
            units={units}
            initialDeceleration={deceleration}
            initialReactionTime={reactionTime}
            initialBrakingForce={brakingForce}
            initialMass={mass}
            initialUseBrakingForce={useBrakingForce}
            initialDebugMode={debugMode}
            onOpenUnits={(
              newDeceleration,
              newReactionTime,
              newBrakingForce,
              newMass,
              newUseBrakingForce,
              newDebugMode,
            ) => {
              setDeceleration(newDeceleration);
              setReactionTime(newReactionTime);
              setBrakingForce(newBrakingForce);
              setMass(newMass);
              setUseBrakingForce(newUseBrakingForce);
              setDebugMode(newDebugMode);
              setPage(3);
            }}
            onSaveAndBack={(
              newDeceleration,
              newReactionTime,
              newBrakingForce,
              newMass,
              newUseBrakingForce,
              newDebugMode,
            ) => {
              setDeceleration(newDeceleration);
              setReactionTime(newReactionTime);
              setBrakingForce(newBrakingForce);
              setMass(newMass);
              setUseBrakingForce(newUseBrakingForce);
              setDebugMode(newDebugMode);

              SaveSettingsToFile({
                deceleration: newDeceleration,
                reactionTime: newReactionTime,
                brakingForce: newBrakingForce,
                mass: newMass,
                useBrakingForce: newUseBrakingForce,
                debugMode: newDebugMode,
                units,
              });
              setPage(1);
            }}
          />
        ) : page === 3 ? (
          <Units
            initialUnits={units}
            lang={lang}
            t={t}
            onSaveAndBack={(newUnits) => {
              setUnits(newUnits);
              SaveSettingsToFile({
                deceleration,
                reactionTime,
                brakingForce,
                mass,
                useBrakingForce,
                debugMode,
                units: newUnits,
              });
              setPage(2);
            }}
          />
        ) : null}
      </footer>
    </div>
  );
}
