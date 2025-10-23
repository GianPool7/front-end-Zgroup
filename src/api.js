const API = process.env.REACT_APP_API_URL;

// ---- CRUD Students ----
export async function listStudents() {
  const r = await fetch(`${API}/student`);
  if (!r.ok) throw new Error("Error al listar");
  return r.json();
}

export async function getStudent(id) {
  const r = await fetch(`${API}/student/${id}`);
  if (!r.ok) throw new Error("No encontrado");
  return r.json();
}

export async function createStudent(data) {
  const res = await fetch(`${process.env.REACT_APP_API_URL||"http://127.0.0.1:8000"}/student`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    let detail;
    try { detail = await res.json(); } catch { detail = await res.text(); }
    console.error("❌ Backend error:", res.status, detail);
    // muestra el primer mensaje claro si viene en 'detail'
    const msg = Array.isArray(detail?.detail) ? detail.detail[0]?.msg : String(detail);
    throw new Error(msg || "Error al crear");
  }
  return res.json();
}


// Si implementaste PATCH parcial en el backend; si no, usa "PUT"
export async function updateStudent(id, data) {
  const r = await fetch(`${API}/student/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!r.ok) throw new Error("Error al actualizar");
  return r.json();
}

export async function deleteStudent(id) {
  const r = await fetch(`${API}/student/${id}`, { method: "DELETE" });
  if (!r.ok) throw new Error("Error al eliminar");
  return true;
}
