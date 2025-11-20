// src/components/ui/Ui.jsx

import { AvatarPicker } from "./AvatarPicker";
import { EmotePicker } from "./EmotePicker"; // <-- 1. IMPORT MENU BARU
import React, { useEffect } from 'react'; // <-- 2. IMPORT 'useEffect'
import useWorld from '../../hooks/useWorld'; // <-- 3. IMPORT 'useWorld'

export const UI = () => {
    // 4. Ambil "Action" buat nyalain saklar
    const toggleEmoteMenu = useWorld((state) => state.toggleEmoteMenu);

    // 5. INI "SENSOR" KEYBOARD-NYA
    useEffect(() => {
        const handleKeyDown = (e) => {
            // Kalo pencet 'r' (dan nggak lagi ngetik di input)
            if (e.key.toLowerCase() === 'r') {
                e.preventDefault(); // Biar 'r' nggak ngetik di mana-mana
                toggleEmoteMenu(); // "Nyalain Saklar"
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [toggleEmoteMenu]);

    return (
        <div
            style={{
                position: "fixed",
                bottom: 0,
                left: 0,
                // Kita tambahin zIndex biar UI-nya di atas 3D
                zIndex: 10, 
            }}
        >
            <AvatarPicker />
            <EmotePicker /> {/* 6. RENDER MENU-NYA DI SINI */}
        </div>
    );
};