export const IS_DEV = !import.meta.env.PROD;

export const SAMPLE_AVATARS_LIST = IS_DEV
    ? [
        {
            headIconUrl: "../../public/icons/4818848968015469563.webp",
            id: "8590256991748008892",
            vrmUrl: "/models/8590256991748008892.vrm", // <-- DIBENERIN
        },
        {
            headIconUrl: "../../public/icons/2461672428257674097.webp",
            id: "6493143135142452442",
            vrmUrl: "/models/6493143135142452442.vrm", // <-- DIBENERIN
        },
        {
            headIconUrl: "../../public/icons/7272958678402122157.webp",
            id: "Characterutama",
            vrmUrl: "/models/Characteranim.vrm", // <-- DIBENERIN
        }
    ]
    : [
        {
            headIconUrl: "../../public/icons/7272958678402122157.webp",
            id: "Characterutama",
            vrmUrl: "/models/Characteranim.vrm", // <-- DIBENERIN
        }
    ];