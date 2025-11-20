// src/EmoteData.js

// Ini adalah "database" emote lo.
// Kita pisahin dari 3D biar gampang di-manage.

export const EMOTE_LIST = [
    {
        id: "Cheers", // "ID Perintah" (buat 'action' di MyCharacter)
        name: "Silly Cheers", // Nama di tombol
        iconUrl: "/icons/Cheers.png", // Icon di tombol (PR lo: siapin gambar icon)
        animationUrl: "/Animation/Emote/Cheers.fbx", // Path ke file .fbx lo
    },
    {
        id: "Fallflat",
        name: "Fall flat",
        iconUrl: "/icons/Fallflat.png",
        animationUrl: "/Animation/Emote/Fallflat.fbx",
    },
    {
        id: "Flair",
        name: "Flair",
        iconUrl: "/icons/Flair.png",
        animationUrl: "/Animation/Emote/Flair.fbx",
    },

];