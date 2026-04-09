const sounds = {
  pop: "https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3",
  sparkle: "https://assets.mixkit.co/active_storage/sfx/2436/2436-preview.mp3",
  paper: "https://assets.mixkit.co/active_storage/sfx/2019/2019-preview.mp3",
  click: "https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3",
  success: "https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3",
};

export const playSound = (soundName: keyof typeof sounds) => {
  const audio = new Audio(sounds[soundName]);
  audio.volume = 0.4;
  audio.play().catch((e) => console.log("Sound play blocked:", e));
};
