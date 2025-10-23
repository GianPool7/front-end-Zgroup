import { useState } from "react";
import { createStudent } from "./api";

const empty = {
  dni: "",
  name: "",
  lastname: "",
  notaContinua: "",
  notaParcial: "",
  notaContinuaII: "",
  notaFinal: "",
};

export default function StudentForm({ onSaved }) {
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);
  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  function toNumber(v) {
    // convierte "" en null para no mandar "NaN"
    if (v === "" || v === null || v === undefined) return null;
    const n = Number(v);
    return Number.isFinite(n) ? n : null;
  }

  async function submit(e) {
    e.preventDefault();
    setSaving(true);

    // normaliza y valida DNI (8 dígitos, sin espacios)
    const dni = (form.dni || "").trim();
    if (!/^\d{8}$/.test(dni)) {
      alert("El DNI debe tener exactamente 8 dígitos.");
      setSaving(false);
      return;
    }

    const payload = {
      dni,
      name: (form.name || "").trim(),
      lastname: (form.lastname || "").trim(),
      notaContinua: toNumber(form.notaContinua),
      notaParcial: toNumber(form.notaParcial),
      notaContinuaII: toNumber(form.notaContinuaII),
      notaFinal: toNumber(form.notaFinal),
    };

    // log para ver EXACTAMENTE qué envías
    console.log("POST /student payload =>", payload);

    try {
      await createStudent(payload);
      setForm(empty);
      onSaved?.();
    } catch (err) {
      console.error("❌ createStudent error:", err);
      alert("Error al crear. Revisa consola/Network → Response para el detalle.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={submit} className="bg-white border rounded-2xl p-4 max-w-xl mx-auto shadow-xl">
      <h2 className="font-bold mb-3 text-center text-4xl">Nuevo estudiante</h2>
      <div className="grid grid-cols-2 gap-3">
        <input className="border p-2 rounded" name="dni" value={form.dni} onChange={handle} placeholder="DNI (8 dígitos)" required />
        <input className="border p-2 rounded" name="name" value={form.name} onChange={handle} placeholder="Nombre" required />
        <input className="border p-2 rounded" name="lastname" value={form.lastname} onChange={handle} placeholder="Apellido" required />
        <input className="border p-2 rounded" type="number" step="0.1" name="notaContinua" value={form.notaContinua} onChange={handle} placeholder="Nota Continua" />
        <input className="border p-2 rounded" type="number" step="0.1" name="notaParcial" value={form.notaParcial} onChange={handle} placeholder="Nota Parcial" />
        <input className="border p-2 rounded" type="number" step="0.1" name="notaContinuaII" value={form.notaContinuaII} onChange={handle} placeholder="Nota Continua II" />
        <input className="border p-2 rounded" type="number" step="0.1" name="notaFinal" value={form.notaFinal} onChange={handle} placeholder="Nota Final" />
      </div>
      <div className="flex justify-center">
        <button disabled={saving} className="mt-4 px-4 py-2 bg-green-700 text-white rounded">
          {saving ? "Guardando..." : "Guardar"}
        </button>
      </div>
    </form>
  );
}
