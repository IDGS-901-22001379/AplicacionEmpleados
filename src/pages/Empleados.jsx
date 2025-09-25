import { useEffect, useMemo, useState } from 'react'
import {
  cargarEmpleados,
  crearEmpleado,
  actualizarEmpleado,
  eliminarEmpleado,
  exportarEmpleadosATexto
} from '../services/empleadosService'

const camposIniciales = { id: null, nombre: '', puesto: '', fechaNacimiento: '' }

export default function Empleados() {
  const [empleados, setEmpleados] = useState([])
  const [form, setForm] = useState(camposIniciales)
  const [editId, setEditId] = useState(null)
  const [busqueda, setBusqueda] = useState('')

  useEffect(() => { setEmpleados(cargarEmpleados()) }, [])

  const empleadosFiltrados = useMemo(() => {
    if (!busqueda.trim()) return empleados
    const q = busqueda.toLowerCase()
    return empleados.filter(e =>
      e.nombre.toLowerCase().includes(q) || e.puesto.toLowerCase().includes(q)
    )
  }, [empleados, busqueda])

  const onChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const resetForm = () => { setForm(camposIniciales); setEditId(null) }

  const onSubmit = (e) => {
    e.preventDefault()

    if (!form.nombre.trim() || !form.puesto.trim() || !form.fechaNacimiento) {
      window.Swal?.fire({
        icon: 'info',
        title: 'Campos incompletos',
        text: 'Completa todos los campos antes de continuar'
      }) || alert('Completa todos los campos')
      return
    }

    try {
      if (editId) {
        const lista = actualizarEmpleado({ ...form, id: editId })
        setEmpleados(lista)
        window.Swal?.fire({
          icon: 'success',
          title: 'Empleado actualizado',
          text: 'Los cambios fueron guardados',
          timer: 1500,
          showConfirmButton: false
        })
        resetForm()
      } else {
        const lista = crearEmpleado(form)
        setEmpleados(lista)
        window.Swal?.fire({
          icon: 'success',
          title: 'Empleado agregado',
          text: `${form.nombre} fue registrado correctamente`,
          timer: 1500,
          showConfirmButton: false
        })
        resetForm()
      }
    } catch (err) {
  window.Swal?.fire({
    icon: 'error',
    title: 'Error',
    text: `No se pudo guardar el empleado: ${err.message || err}`
  }) || alert('No se pudo guardar el empleado')
}

  }

  const onEdit = (empleado) => {
    setEditId(empleado.id)
    setForm(empleado)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const onDelete = (id) => {
    (window.Swal?.fire({
      icon: 'warning',
      title: '¿Eliminar este empleado?',
      text: 'No podrás revertir esta acción',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
      reverseButtons: true
    }) || Promise.resolve({ isConfirmed: confirm('¿Eliminar este empleado?') }))
      .then((result) => {
        if (result.isConfirmed) {
          const lista = eliminarEmpleado(id)
          setEmpleados(lista)
          window.Swal?.fire({
            icon: 'success',
            title: 'Eliminado',
            text: 'El empleado fue eliminado',
            timer: 1400,
            showConfirmButton: false
          })
        }
      })
  }

  const edad = (fechaISO) => {
    if (!fechaISO) return '-'
    const n = new Date(fechaISO)
    const diff = Date.now() - n.getTime()
    const years = new Date(diff).getUTCFullYear() - 1970
    return `${years} años`
  }

  return (
    <section className="container section">
      <div className="card">
        <h2 style={{ marginTop: 0 }}>Registro de Empleados</h2>

        {/* GRID RESPONSIVE */}
        <form onSubmit={onSubmit} className="empleados-form">
          <div className="span-2">
            <label className="label">Nombre</label>
            <input
              className="input"
              name="nombre"
              value={form.nombre}
              onChange={onChange}
              placeholder="Ej: Ana Pérez"
            />
          </div>

          <div>
            <label className="label">Puesto</label>
            <input
              className="input"
              name="puesto"
              value={form.puesto}
              onChange={onChange}
              placeholder="Ej: Ventas"
            />
          </div>

          <div>
            <label className="label">Fecha de nacimiento</label>
            <input
              className="input"
              type="date"
              name="fechaNacimiento"
              value={form.fechaNacimiento}
              onChange={onChange}
            />
          </div>

          {/* BOTONES FLEX-WRAP EN MÓVIL */}
          <div className="empleados-actions">
            <button type="submit" className="btn btn-primary">
              {editId ? 'Guardar cambios' : 'Agregar empleado'}
            </button>

            {editId && (
              <button type="button" onClick={resetForm} className="btn">
                Cancelar
              </button>
            )}

            <button
              type="button"
              className="btn btn-sky"
              onClick={() => {
                exportarEmpleadosATexto(empleados)
                window.Swal?.fire({
                  icon: 'success',
                  title: 'Exportado',
                  text: 'Se generó empleados.txt',
                  timer: 1200,
                  showConfirmButton: false
                })
              }}
              title="Exporta la lista a empleados.txt"
            >
              Exportar a empleados.txt
            </button>
          </div>
        </form>
      </div>

      <div className="card" style={{ marginTop: 16 }}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', justifyContent: 'space-between' }}>
          <h3 style={{ margin: 0 }}>Listado</h3>
          <input
            className="input search"
            placeholder="Buscar por nombre o puesto…"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>

        <div className="list-grid" style={{ marginTop: 16 }}>
          {empleadosFiltrados.length === 0 && (
            <div className="small">Sin resultados</div>
          )}

          {empleadosFiltrados.map((emp) => (
            <article key={emp.id} className="card-sm">
              <header className="card-head">
                <h4 style={{ margin: 0 }}>{emp.nombre}</h4>
                <span className="meta">{edad(emp.fechaNacimiento)}</span>
              </header>

              <p className="small" style={{ margin: '6px 0 2px' }}>
                Puesto: <b>{emp.puesto}</b>
              </p>
              <p className="small">Nacimiento: {emp.fechaNacimiento || '-'}</p>

              <div className="actions">
                <button className="btn" onClick={() => onEdit(emp)}>Editar</button>
                <button className="btn btn-danger" onClick={() => onDelete(emp.id)}>Eliminar</button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
