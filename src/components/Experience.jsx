// src/Experience.jsx (atau Scene.jsx)

import { Sky } from '@react-three/drei'
// Perhatiin 'SimpleCharacter' udah nggak di-import di sini
import { Suspense, useRef } from 'react'
import { useFrame } from '@react-three/fiber'

// 🔥 IMPORT FILE BARU LO 🔥
import MyCharacter from './Mycharacter.jsx'
import useWorld from '../hooks/useWorld.js'
import { InfiniteWorld } from './InfiniteWorld.jsx'

// "Kamus" Mixamo udah HILANG dari sini (pindah ke MyCharacter.jsx)

export function Scene() {
    // 'ref' tetep di sini buat ngontrol
    const characterRef = useRef(null)
    const computeCharacterCell = useWorld((state) => state.computeCharacterCell)

    useFrame(() => {
        if (characterRef.current) {
            computeCharacterCell(characterRef.current.position)
        }
    });
    // Respawn logic tetep di sini
    useFrame(() => {
        if (characterRef.current == null) return
        if (characterRef.current.position.y < -10) {
            characterRef.current.position.set(0, 0, 0)
        }
    });

    return (
        <>
            <Sky />
            <directionalLight intensity={1.2} position={[5, 10, 10]} castShadow />
            <ambientLight intensity={1} />

            {/* 🔥 KODE LO JADI BERSIH BANGET 🔥 */}
            <Suspense>
                <MyCharacter  ref={characterRef}/>
            </Suspense>
            {/* Lantai & Rintangan lo */}
            <InfiniteWorld />
        </>
    )
}