import { Canvas } from '@react-three/fiber'
import { OrbitControls, Stage } from '@react-three/drei'
import { Suspense } from 'react'
// @ts-ignore - Falso positivo de TypeScript con el archivo generado por gltfjsx
import { Model } from './components/Isla'
import { Button } from './components/ui/button'

function App() {
  return (
    <div className="dark min-h-screen bg-background text-foreground font-sans flex flex-col selection:bg-primary/20">

      <header className="w-full flex items-center justify-between px-6 md:px-12 py-6 border-b border-white/20">
        <div className="text-sm font-bold uppercase text-foreground">
          Isla
        </div>
        <nav className="flex items-center gap-4">

          <Button variant="secondary" className="px-5 py-2.5 h-auto text-sm">
            Descubrir
          </Button>

          <Button variant="default" className="px-5 py-2.5 h-auto text-sm">
            Contacto
          </Button>
        </nav>
      </header>

      <main className="flex-1 flex flex-col w-full h-full items-center justify-center p-6 md:p-12 gap-12">

        <div className="w-full max-w-5xl h-[50vh] md:h-[60vh] relative flex items-center justify-center">

          <Canvas className="w-full h-full cursor-grab active:cursor-grabbing" camera={{ position: [0, 5, 20], fov: 40 }}>
            <Suspense fallback={null}>
              <Stage environment="city" intensity={0.5} adjustCamera={1.2}>
                <Model />
              </Stage>
            </Suspense>
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              makeDefault
              autoRotate
              autoRotateSpeed={0.8}
              maxPolarAngle={Math.PI / 2}
              minPolarAngle={Math.PI / 3}
            />
          </Canvas>

        </div>

        <div className="max-w-3xl flex flex-col items-center text-center pb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Naturaleza Digital.
          </h1>
          <p className="text-muted-foreground text-base md:text-lg mb-8">
            Explora un entorno tridimensional sin salir del navegador.
            Gira, observa y sumérgete en una representación detallada
            donde el diseño paramétrico se encuentra con la serenidad visual.
          </p>
          <Button variant="default" className="px-8 py-3 text-base h-auto transition-transform hover:scale-105 duration-300">
            Iniciar Experiencia
          </Button>
        </div>

      </main>

    </div>
  )
}

export default App
