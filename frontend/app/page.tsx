// frontend/app/page.tsx
'use client';

import { useEffect, useState } from 'react';
import {
  Usuario,
  NewUser,
  getUsuarios,
  createUsuario,
  deleteUsuario,
} from '@/lib/api';

export default function HomePage() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState<NewUser>({
    tipoDocumento: 'CC',
    cedula: '',
    nombre: '',
    apellido: '',
    correo: '',
    telefono: '',
    direccion: '',
  });

  const cargarUsuarios = async () => {
    try {
      setLoading(true);
      const data = await getUsuarios();
      setUsuarios(data);
      setError(null);
    } catch (e: any) {
      setError(e.message || 'Error al cargar usuarios');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarUsuarios();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createUsuario(form);
      await cargarUsuarios();
      setForm({
        tipoDocumento: 'CC',
        cedula: '',
        nombre: '',
        apellido: '',
        correo: '',
        telefono: '',
        direccion: '',
      });
      alert('Usuario creado correctamente');
    } catch (e: any) {
      alert(e.message || 'Error al crear usuario');
    }
  };

  const handleDelete = async (cedula: string) => {
    if (!confirm(`¿Eliminar usuario con cédula ${cedula}?`)) return;

    try {
      await deleteUsuario(cedula);
      await cargarUsuarios();
    } catch (e: any) {
      alert(e.message || 'Error al eliminar usuario');
    }
  };

  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <h1 className="text-2xl font-bold mb-6">Gestión de Usuarios</h1>

      {/* FORMULARIO */}
      <section className="bg-white p-4 rounded shadow mb-8 max-w-xl">
        <h2 className="text-xl font-semibold mb-4">Crear usuario</h2>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="flex gap-3">
            <div className="flex-1">
              <label className="block text-sm font-medium mb-1">
                Tipo documento
              </label>
              <select
                name="tipoDocumento"
                value={form.tipoDocumento || 'CC'}
                onChange={handleChange}
                className="w-full border rounded px-2 py-1"
              >
                <option value="CC">CC</option>
                <option value="TI">TI</option>
                <option value="CE">CE</option>
              </select>
            </div>

            <div className="flex-1">
              <label className="block text-sm font-medium mb-1">
                Cédula
              </label>
              <input
                type="text"
                name="cedula"
                value={form.cedula || ''}
                onChange={handleChange}
                className="w-full border rounded px-2 py-1"
                required
              />
            </div>
          </div>

          <div className="flex gap-3">
            <div className="flex-1">
              <label className="block text-sm font-medium mb-1">
                Nombre
              </label>
              <input
                type="text"
                name="nombre"
                value={form.nombre || ''}
                onChange={handleChange}
                className="w-full border rounded px-2 py-1"
                required
              />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium mb-1">
                Apellido
              </label>
              <input
                type="text"
                name="apellido"
                value={form.apellido || ''}
                onChange={handleChange}
                className="w-full border rounded px-2 py-1"
                required
              />
            </div>
          </div>

          <div className="flex gap-3">
            <div className="flex-1">
              <label className="block text-sm font-medium mb-1">
                Correo
              </label>
              <input
                type="email"
                name="correo"
                value={form.correo || ''}
                onChange={handleChange}
                className="w-full border rounded px-2 py-1"
              />
            </div>
            <div className="flex-1">
              <label className="block text-sm font-medium mb-1">
                Teléfono
              </label>
              <input
                type="text"
                name="telefono"
                value={form.telefono || ''}
                onChange={handleChange}
                className="w-full border rounded px-2 py-1"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Dirección
            </label>
            <input
              type="text"
              name="direccion"
              value={form.direccion || ''}
              onChange={handleChange}
              className="w-full border rounded px-2 py-1"
            />
          </div>

          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Guardar usuario
          </button>
        </form>
      </section>

      {/* LISTADO */}
      <section className="bg-white p-4 rounded shadow">
        <h2 className="text-xl font-semibold mb-4">Listado de usuarios</h2>

        {loading && <p>Cargando usuarios...</p>}
        {error && <p className="text-red-500">{error}</p>}

        {!loading && usuarios.length === 0 && (
          <p>No hay usuarios registrados.</p>
        )}

        {!loading && usuarios.length > 0 && (
          <table className="w-full border border-slate-300 text-sm">
            <thead>
              <tr className="bg-slate-100">
                <th className="border px-2 py-1 text-left">Cédula</th>
                <th className="border px-2 py-1 text-left">Nombre</th>
                <th className="border px-2 py-1 text-left">Correo</th>
                <th className="border px-2 py-1 text-left">Teléfono</th>
                <th className="border px-2 py-1 text-left">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.map(u => (
                <tr key={u.cedula}>
                  <td className="border px-2 py-1">{u.cedula}</td>
                  <td className="border px-2 py-1">
                    {u.nombre} {u.apellido}
                  </td>
                  <td className="border px-2 py-1">{u.correo}</td>
                  <td className="border px-2 py-1">{u.telefono}</td>
                  <td className="border px-2 py-1">
                    <button
                      onClick={() => handleDelete(u.cedula)}
                      className="text-red-600 hover:underline"
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </main>
  );
}

