import React, { useState } from "react";


const estados = {
  EN_TIERRA: "En Tierra",
  VOLANDO: "Volando",
  GRABANDO: "Grabando",
  ATERRIZANDO: "Aterrizando",
  EMERGENCIA: "Emergencia",
};

export default function DroneApp() {
  const [estado, setEstado] = useState(estados.EN_TIERRA);
  const [log, setLog] = useState([]);

  const agregarLog = (mensaje) => {
    setLog((prev) => [mensaje, ...prev]);
  };

  // Acciones disponibles
  const despegar = () => {
    if (estado === estados.EN_TIERRA) {
      agregarLog("🚀 Despegando...");
      setEstado(estados.VOLANDO);
    } else {
      agregarLog("❌ No puede despegar en este estado.");
    }
  };

  const grabar = () => {
    if (estado === estados.VOLANDO) {
      agregarLog("🎥 Comenzando a grabar...");
      setEstado(estados.GRABANDO);
    } else if (estado === estados.GRABANDO) {
      agregarLog("❌ Ya está grabando.");
    } else {
      agregarLog("❌ No se puede grabar en este estado.");
    }
  };

  const aterrizar = () => {
    if (estado === estados.VOLANDO || estado === estados.GRABANDO) {
      agregarLog("⬇️ Iniciando aterrizaje...");
      setEstado(estados.ATERRIZANDO);
    } else if (estado === estados.ATERRIZANDO) {
      agregarLog("🛬 El dron ya está aterrizando...");
    } else if (estado === estados.EMERGENCIA) {
      agregarLog("⚠️ Aterrizando de emergencia...");
      setEstado(estados.EN_TIERRA);
    } else {
      agregarLog("❌ No puede aterrizar en este estado.");
    }
  };

  const emergencia = () => {
    if (estado !== estados.EN_TIERRA && estado !== estados.EMERGENCIA) {
      agregarLog("⚠️ Emergencia detectada. Aterrizando de inmediato.");
      setEstado(estados.EMERGENCIA);
    } else {
      agregarLog("❌ Emergencia sin efecto en este estado.");
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">🚁 Control de Dron</h1>

      <div className="mb-4 p-4 border rounded-2xl bg-gray-50">
        <p className="text-lg">
          <strong>Estado actual:</strong> {estado}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2 mb-4">
        <button onClick={despegar}>Despegar</button>
        <button onClick={grabar}>Grabar</button>
        <button onClick={aterrizar}>Aterrizar</button>
        <button variant="destructive" onClick={emergencia}>
          Emergencia
        </button>
      </div>

      <div className="p-4 border rounded-2xl bg-white h-60 overflow-y-auto">
        <h2 className="text-lg font-semibold mb-2">📜 Registro de acciones</h2>
        <ul className="space-y-1">
          {log.map((item, index) => (
            <li key={index} className="text-sm">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}