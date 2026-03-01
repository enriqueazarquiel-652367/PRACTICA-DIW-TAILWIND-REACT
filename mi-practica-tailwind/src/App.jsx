import Button from './components/Button'

function App() {
  return (
    <div className="p-10 flex flex-col gap-4 items-start">
      <h1 className="text-2xl font-bold mb-4">Prueba de Componentes </h1>

      <div className="flex gap-2">
        <Button variant="primary">Botón Primario</Button>
        <Button variant="secondary">Botón Secundario</Button>
        <Button variant="danger">Botón Peligro</Button>
        <Button variant="primary" disabled>Botón Bloqueado</Button>
      </div>
    </div>
  )
}

export default App