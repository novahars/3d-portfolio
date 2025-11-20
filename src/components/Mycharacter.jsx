// src/MyCharacter.jsx

import { SimpleCharacter } from '@react-three/viverse'
import React, { forwardRef, useEffect } from 'react' // Pastiin useEffect ada
import useWorld from '../hooks/useWorld'

// 🔥 1. IMPORT "DATABASE" EMOTE LO 🔥
import { EMOTE_LIST } from '../EmoteData'; 

// "Kamus" Mixamo lo
const mixamoBoneMap = {
  hips: "mixamorigHips",
  spine: "mixamorigSpine",
  spine1: "mixamorigSpine1",
  spine2: "mixamorigSpine2",
  neck: "mixamorigNeck",
  head: "mixamorigHead",
  leftShoulder: "mixamorigLeftShoulder",
  leftArm: "mixamorigLeftArm",
  leftForeArm: "mixamorigLeftForeArm",
  leftHand: "mixamorigLeftHand",
  leftHandThumb1: "mixamorigLeftHandThumb1",
  leftHandThumb2: "mixamorigLeftHandThumb2",
  leftHandThumb3: "mixamorigLeftHandThumb3",
  leftHandIndex1: "mixamorigLeftHandIndex1",
  leftHandIndex2: "mixamorigLeftHandIndex2",
  leftHandIndex3: "mixamorigLeftHandIndex3",
  leftHandMiddle1: "mixamorigLeftHandMiddle1",
  leftHandMiddle2: "mixamorigLeftHandMiddle2",
  leftHandMiddle3: "mixamorigLeftHandMiddle3",
  leftHandRing1: "mixamorigLeftHandRing1",
  leftHandRing2: "mixamorigLeftHandRing2",
  leftHandRing3: "mixamorigLeftHandRing3",
  leftHandPinky1: "mixamorigLeftHandPinky1",
  leftHandPinky2: "mixamorigLeftHandPinky2",
  leftHandPinky3: "mixamorigLeftHandPinky3",
  rightShoulder: "mixamorigRightShoulder",
  rightArm: "mixamorigRightArm",
  rightForeArm: "mixamorigRightForeArm",
  rightHand: "mixamorigRightHand",
  rightHandThumb1: "mixamorigRightHandThumb1",
  rightHandThumb2: "mixamorigRightHandThumb2",
  rightHandThumb3: "mixamorigRightHandThumb3",
  rightHandIndex1: "mixamorigRightHandIndex1",
  rightHandIndex2: "mixamorigRightHandIndex2",
  rightHandIndex3: "mixamorigRightHandIndex3",
  rightHandMiddle1: "mixamorigRightHandMiddle1",
  rightHandMiddle2: "mixamorigRightHandMiddle2",
  rightHandMiddle3: "mixamorigRightHandMiddle3",
  rightHandRing1: "mixamorigRightHandRing1",
  rightHandRing2: "mixamorigRightHandRing2",
  rightHandRing3: "mixamorigRightHandRing3",
  rightHandPinky1: "mixamorigRightHandPinky1",
  rightHandPinky2: "mixamorigRightHandPinky2",
  rightHandPinky3: "mixamorigRightHandPinky3",
  leftUpLeg: "mixamorigLeftUpLeg",
  leftLeg: "mixamorigLeftLeg",
  leftFoot: "mixamorigLeftFoot",
  leftToeBase: "mixamorigLeftToeBase",
  rightUpLeg: "mixamorigRightUpLeg",
  rightLeg: "mixamorigRightLeg",
  rightFoot: "mixamorigRightFoot",
  rightToeBase: "mixamorigRightToeBase"
}

// 🔥 2. "PABRIK" ANIMASI DINAMIS 🔥
// Ini "ngebaca" EMOTE_LIST lo dan ngubah jadi format 'animation'
const emoteAnimations = EMOTE_LIST.reduce((acc, emote) => {
    // Slot name-nya SAMA dengan ID emote (misal: 'Cheers': {...})
    acc[emote.id] = { 
        url: emote.animationUrl, // Ambil URL dari data
        boneMap: mixamoBoneMap,
        removeXZMovement: true,
    };
    return acc;
}, {});

// --- KOMPONEN KARAKTER LO ---
const MyCharacter = forwardRef((props, ref) => {
  // 3. Ambil semua state dari "Otak" (useWorld)
  const avatar = useWorld((state) => state.avatar);
  const currentAction = useWorld((state) => state.currentAction);
  const playAction = useWorld((state) => state.playAction);

  // 4. "Reset" perintah emote (biar nggak nge-loop)
  useEffect(() => {
    if (currentAction) {
      const timer = setTimeout(() => {
        playAction(null); 
      }, 100); 
      return () => clearTimeout(timer);
    }
  }, [currentAction, playAction]); 
  
  return (
    <SimpleCharacter
      key={avatar.id} 
      ref={ref} 
      model={{ url: avatar.vrmUrl }} 
      
      // 5. "Perintah" emote dari "Otak"
      action={currentAction}
      
      // HAPUS 'actionBindings' (Kita pake Direct Mapping)

      animation={{
        // 7 ANIMASI DASAR (WAJIB ADA)
        idle: { url: '/Animation/Idle.fbx', boneMap: mixamoBoneMap, removeXZMovement: true },
        walk: { url: '/Animation/Walk.fbx', boneMap: mixamoBoneMap, removeXZMovement: true },
        // run: { url: '/Animation/Run.fbx', boneMap: mixamoBoneMap, removeXZMovement: true },
        jumpStart: { url: '/Animation/JumpStart.fbx', boneMap: mixamoBoneMap, removeXZMovement: true },
        jumpUp: { url: '/Animation/JumpUp.fbx', boneMap: mixamoBoneMap, removeXZMovement: true },
        jumpLoop: { url: '/Animation/JumpLoop.fbx', boneMap: mixamoBoneMap, removeXZMovement: true },
        jumpDown: { url: '/Animation/JumpDown.fbx', boneMap: mixamoBoneMap, removeXZMovement: true },
        
        // 🔥 6. SEBAR SEMUA EMOTE DARI "PABRIK" 🔥
        ...emoteAnimations 
      }}
    />
  )
})

export default MyCharacter