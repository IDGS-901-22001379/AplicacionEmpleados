// Persistencia simple en localStorage + exportación a .txt con File System Access API.

const KEY = 'empleados_data_v1'

// Helpers de almacenamiento
function getAll() {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function setAll(lista) {
  localStorage.setItem(KEY, JSON.stringify(lista))
}

// API pública
export function cargarEmpleados() {
  return getAll()
}

export function crearEmpleado(data) {
  const lista = getAll()
  const nuevo = {
    id: crypto.randomUUID(),
    nombre: data.nombre.trim(),
    puesto: data.puesto.trim(),
    fechaNacimiento: data.fechaNacimiento || ''
  }
  const out = [nuevo, ...lista]
  setAll(out)
  return out
}

export function actualizarEmpleado(emp) {
  const lista = getAll()
  const out = lista.map(e => (e.id === emp.id ? { ...e, ...emp } : e))
  setAll(out)
  return out
}

export function eliminarEmpleado(id) {
  const lista = getAll()
  const out = lista.filter(e => e.id !== id)
  setAll(out)
  return out
}

// Exportación a empleados.txt
export async function exportarEmpleadosATexto(empleados = []) {
  if (!empleados.length) {
    alert('No hay empleados para exportar.')
    return
  }

  const contenido = empleados
    .map(e => `ID:${e.id} | Nombre:${e.nombre} | Puesto:${e.puesto} | Nacimiento:${e.fechaNacimiento}`)
    .join('\n') + '\n'

  // Intento con File System Access API
  try {
    if ('showSaveFilePicker' in window) {
      const handle = await window.showSaveFilePicker({
        suggestedName: 'empleados.txt',
        types: [{ description: 'Archivo de texto', accept: { 'text/plain': ['.txt'] } }]
      })
      const writable = await handle.createWritable()
      await writable.write(contenido)
      await writable.close()
      alert('✅ Exportado a empleados.txt')
      return
    }
  } catch (e) {
    console.error('Error usando File System Access API:', e)
  }

  // Fallback: descarga como archivo
  const blob = new Blob([contenido], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'empleados.txt'
  a.click()
  URL.revokeObjectURL(url)
  alert('✅ Exportado (descargado) como empleados.txt')
}
