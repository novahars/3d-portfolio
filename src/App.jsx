
import { Suspense } from "react"
import { Canvas } from '@react-three/fiber'
import { Viverse } from '@react-three/viverse'
import { Scene } from "./components/Experience"
import { UI } from "./components/ui/Ui"

export default function App() {
  return (

    <Viverse>
      <Canvas
        style={{ position: "absolute", inset: "0", touchAction: "none" }}
        camera={{ fov: 90, position: [0, 2, 2] }}
        shadows>
      {/* <Suspense fallback={null}> */}
        <Scene />
      {/* </Suspense> */}
      </Canvas >
      <UI />
    </Viverse>
  )
}