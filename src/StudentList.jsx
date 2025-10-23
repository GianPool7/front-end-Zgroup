import { useEffect, useState } from "react";
import { listStudents, deleteStudent, updateStudent } from "./api";

export default function StudentList(){
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  // estado del modal
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null); // { ...student }
  const [saving, setSaving] = useState(false);

  async function load(){
    try {
      setLoading(true);
      setData(await listStudents());
    } catch (e) { setErr(String(e.message || e)); }
    finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  async function handleDelete(id) {
    if (!window.confirm("¿Seguro que deseas eliminar este estudiante?")) return;
    try {
      await deleteStudent(id);
      setData(prev => prev.filter(s => s.id !== id));
    } catch (e) {
      alert("❌ Error al eliminar: " + (e.message || e));
    }
  }

  function openEditModal(student){
    // clonamos para no mutar la fila directamente
    setEditing({ ...student });
    setOpen(true);
  }
  function closeModal(){
    setOpen(false);
    setEditing(null);
  }

  function handleEditChange(e){
    const { name, value } = e.target;
    setEditing(prev => ({ ...prev, [name]: value }));
  }

  async function saveEdit(){
    if (!editing) return;
    setSaving(true);

    // normalizar números
    const body = {
      dni: editing.dni?.toString().trim(),          // si permites editar DNI
      name: editing.name?.trim(),
      lastname: editing.lastname?.trim(),
      notaContinua: Number(editing.notaContinua),
      notaParcial: Number(editing.notaParcial),
      notaContinuaII: Number(editing.notaContinuaII),
      notaFinal: Number(editing.notaFinal),
    };

    try {
      const updated = await updateStudent(editing.id, body); // backend devuelve el doc actualizado
      // reflejar en tabla sin recargar todo
      setData(prev => prev.map(s => (s.id === updated.id ? updated : s)));
      closeModal();
    } catch (e) {
      alert("❌ Error al actualizar: " + (e.message || e));
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <p className="p-4">Cargando...</p>;
  if (err) return <p className="p-4 text-red-600">{err}</p>;
  if (!data.length) return <p className="p-4">Sin estudiantes aún.</p>;

  return (
    <div className="p-4 space-y-2">
      <table className="min-w-full table-auto">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="px-4 py-2 text-center">DNI</th>
            <th className="px-4 py-2 text-center">Nombre</th>
            <th className="px-4 py-2 text-center">Apellido</th>
            <th className="px-4 py-2 text-center">Nota continua</th>
            <th className="px-4 py-2 text-center">Nota Parcial</th>
            <th className="px-4 py-2 text-center">Nota continua II</th>
            <th className="px-4 py-2 text-center">Nota Final</th>
            <th className="px-4 py-2 text-center">Promedio</th>
            <th className="px-4 py-2 text-center">Estado</th>
            <th className="px-4 py-2 text-center">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {data.map(s => (
            <tr key={s.id} className="border-b hover:bg-gray-50 text-center">
              <td className="px-4 py-2">{s.dni}</td>
              <td className="px-4 py-2">{s.name}</td>
              <td className="px-4 py-2">{s.lastname}</td>
              <td className="px-4 py-2">{s.notaContinua}</td>
              <td className="px-4 py-2">{s.notaParcial}</td>
              <td className="px-4 py-2">{s.notaContinuaII}</td>
              <td className="px-4 py-2">{s.notaFinal}</td>
              <td className="px-4 py-2">{s.promedio}</td>
              <td className="px-4 py-2">
                {s.promedio > 13 ? (
                  <span className="bg-green-500 text-white rounded-lg px-2 py-1">Aprobado</span>
                ) : (
                  <span className="bg-red-500 text-white rounded-lg px-2 py-1">Desaprobado</span>
                )}
              </td>
              <td className="flex justify-evenly py-2">
                <button
                  onClick={() => openEditModal(s)}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white p-2 rounded-lg"
                >
                  Editar
                </button>
                <button
                  onClick={() => handleDelete(s.id)}
                  className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* MODAL */}
      {open && editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* backdrop */}
          <div className="absolute inset-0 bg-black/50" onClick={closeModal} />
          {/* content */}
          <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-lg p-6">
            <h3 className="text-xl font-semibold mb-4">Editar estudiante</h3>
            <div className="grid grid-cols-2 gap-3">
              <input
                className="border p-2 rounded"
                name="dni"
                value={editing.dni || ""}
                onChange={handleEditChange}
                placeholder="DNI"
              />
              <input
                className="border p-2 rounded"
                name="name"
                value={editing.name || ""}
                onChange={handleEditChange}
                placeholder="Nombre"
              />
              <input
                className="border p-2 rounded"
                name="lastname"
                value={editing.lastname || ""}
                onChange={handleEditChange}
                placeholder="Apellido"
              />
              <input
                className="border p-2 rounded"
                type="number"
                step="0.1"
                name="notaContinua"
                value={editing.notaContinua}
                onChange={handleEditChange}
                placeholder="Nota Continua"
              />
              <input
                className="border p-2 rounded"
                type="number"
                step="0.1"
                name="notaParcial"
                value={editing.notaParcial}
                onChange={handleEditChange}
                placeholder="Nota Parcial"
              />
              <input
                className="border p-2 rounded"
                type="number"
                step="0.1"
                name="notaContinuaII"
                value={editing.notaContinuaII}
                onChange={handleEditChange}
                placeholder="Nota Continua II"
              />
              <input
                className="border p-2 rounded"
                type="number"
                step="0.1"
                name="notaFinal"
                value={editing.notaFinal}
                onChange={handleEditChange}
                placeholder="Nota Final"
              />
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button onClick={closeModal} className="px-4 py-2 rounded border">Cancelar</button>
              <button
                onClick={saveEdit}
                disabled={saving}
                className="px-4 py-2 rounded bg-blue-600 text-white disabled:opacity-50"
              >
                {saving ? "Guardando..." : "Guardar cambios"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
