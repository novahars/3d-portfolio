// src/components/ui/EmotePicker.jsx

import React from 'react';
import useWorld from '../../hooks/useWorld';
import { EMOTE_LIST } from '../../EmoteData'; // <-- Import "Database" lo

export const EmotePicker = () => {
    // 1. Dengerin "Saklar"
    const isEmoteMenuOpen = useWorld((state) => state.isEmoteMenuOpen);
    
    // 2. Ambil "Action" buat ngirim perintah
    const playAction = useWorld((state) => state.playAction);

    // 🔥 INI JAWABAN BUAT MASALAH LO 🔥
    // Kalo "Saklar"-nya 'false' (mati), jangan render apa-apa
    if (!isEmoteMenuOpen) {
        return null;
    }

    // Kalo "Saklar"-nya 'true' (nyala), baru render menu ini:
    return (
        <div style={{
            position: 'fixed',
            bottom: '80px', // Atur posisinya di atas AvatarPicker
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            gap: '10px',
            background: 'rgba(0, 0, 0, 0.7)',
            padding: '10px',
            borderRadius: '10px',
        }}>
            {/* 3. Kita "looping" database emote lo */}
            {EMOTE_LIST.map((emote) => (
                <button 
                    key={emote.id} 
                    onClick={() => playAction(emote.id)} // <-- Kirim "ID Perintah"
                    title={emote.name}
                >
                    <img 
                        src={emote.iconUrl} // <-- Pake icon dari database
                        alt={emote.name} 
                        style={{ width: '40px', height: '40px' }} 
                    />
                </button>
            ))}
        </div>
    );
};