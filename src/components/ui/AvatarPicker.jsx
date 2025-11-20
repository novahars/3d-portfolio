// src/components/ui/AvatarPicker.jsx

// HAPUS: useViverseAvatarList
import { SAMPLE_AVATARS_LIST } from "../../SampleData"; // Import data lokal kita
import  useWorld  from "../../hooks/useWorld"; // Import "Pusat Kontrol" kita

export const AvatarPicker = () => {
    // 1. Kita nggak pake Viverse. Langsung pake data lokal.
    const avatarList = SAMPLE_AVATARS_LIST;

    // 2. Ambil 'setAvatar' dari "Pusat Kontrol"
    const setAvatar = useWorld((state) => state.setAvatar);
    
    // 3. Ambil avatar yang lagi aktif (biar bisa kita kasih style)
    const activeAvatar = useWorld((state) => state.avatar);

    return avatarList.map((avatar) => (
        <div 
            key={avatar.id} 
            style={{
                width: "64px",
                height: "64px",
                margin: "4px",
                border: avatar.id === activeAvatar.id ? "3px solid white" : "3px solid transparent", // Style kalo lagi aktif
                cursor: "pointer",
            }}
            // 4. BUG FIX: Kirim 'avatar' yang dipilih ke 'setAvatar'
            onClick={() => setAvatar(avatar)} 
        >
            <img 
                src={avatar.headIconUrl} 
                style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                }}
                alt={`Avatar ${avatar.id}`}
            />
        </div>
    ));
};