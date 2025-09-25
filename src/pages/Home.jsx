export default function Home() {
  return (
    <section className="container section grid grid-2">
      <div>
        <h1 className="hero-title">
          Gestiona tus <span className="hero-highlight">Empleados</span> fácil y rápido
        </h1>
        <p className="hero-text" style={{marginTop:12}}>
          Alta, edición y eliminación con una interfaz limpia. Exporta los registros a
          <code style={{marginLeft:6, padding:'2px 6px', background:'#eef2f7', borderRadius:8}}>empleados.txt</code>.
          Esta app es una PWA: instálala y úsala offline.
        </p>
        <ul className="hero-text" style={{marginTop:12, paddingLeft:18}}>
          <li>Agregar empleados con nombre, puesto y fecha de nacimiento.</li>
          <li>Buscar, editar y eliminar.</li>
          <li>Exportar a <b>empleados.txt</b>.</li>
        </ul>

        <div style={{display:'flex', gap:12, marginTop:16}}>
          <a href="/empleados" className="btn btn-primary">Ir a Empleados</a>
          
        </div>
      </div>

      <div className="card hidden" aria-hidden="true">
        {/* espacio para una imagen/ilustración futura */}
      </div>
    </section>
  )
}
