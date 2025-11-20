// src/hooks/useWorld.js

import { create } from 'zustand'
import { SAMPLE_AVATARS_LIST } from '../SampleData'
import { Vector3 } from 'three' // <-- IMPORT Vector3 BUAT POSISI

export const GRID_CELL_SIZE = 10
export const HALF_GRID_CELL_SIZE = GRID_CELL_SIZE / 2

// 🔥 FIX #1: TAMBAHIN ', get' DI SINI
const useWorld = create((set, get) => ({
    avatar: SAMPLE_AVATARS_LIST[2],
    setAvatar: (avatar) => set({ avatar }),
    gridposition: { x: 0, y: 0 },
    gridsize: { x: 3, y: 3 },

    // 🔥 FIX #2: TAMBAHIN STATE BUAT NYIMPEN POSISI
    characterPosition: new Vector3(),

    computeCharacterCell: (position) => {
        const newCellx = Math.floor(
            (position.x + HALF_GRID_CELL_SIZE) / GRID_CELL_SIZE
        );
        const newCellZ = Math.floor(
            (position.z + HALF_GRID_CELL_SIZE) / GRID_CELL_SIZE
        );

        // 🔥 'get()' SEKARANG UDAH DIKENALIN
        const { gridposition } = get();

        if (newCellx !== gridposition.x || newCellZ !== gridposition.y) {
            console.log("New Cell:", { x: newCellx, y: newCellZ });
            set({ gridposition: { x: newCellx, y: newCellZ } });
        }

        // 🔥 'characterPosition' SEKARANG UDAH DIKENALIN
        get().characterPosition.copy(position);
    },
    // 1. State "Saklar" buat Menu Emote (default mati)
    isEmoteMenuOpen: false,

    // 2. State "Perintah" Emote
    currentAction: null,

    // 3. Action buat "Nyalain/Matiin" Saklar
    toggleEmoteMenu: () => {
        set((state) => ({ isEmoteMenuOpen: !state.isEmoteMenuOpen }))
    },

    // 4. Action buat "Mainin" Emote (MODIFIKASI)
    playAction: (actionName) => {
        // Pas milih emote, "perintah" dikirim, dan MENU-NYA OTOMATIS KETUTUP
        set({ currentAction: actionName, isEmoteMenuOpen: false })
    },
}));


export default useWorld;