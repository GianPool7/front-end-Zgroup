import { useState } from "react";
import StudentForm from "./CreateStudent";
import StudentList from "./StudentList";
import './App.css';

export default function App(){
  const [reload, setReload] = useState(0);
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-blue-700 text-center mb-6">ZTRACK - Estudiantes</h1>
      <StudentForm onSaved={() => setReload(r => r + 1)} />
      <StudentList key={reload} />
    </div>
  );
}