const FEATURES = [
  {
      "extendRange": "0xc10c38",
      "noRocketDamage": "0xc6bf3c",
      "speed1": "0x1983ae8",
      "speed2": "0x1983ae8",
      "noCooldown": "0xc8941c",
      "speed6": "0x1983ae8",
      "highDamage": "0xced55c,0xced560,0xced5a4",
      "noMineralCooldown": "0xb93558",
      "antiReport": "0x7319d0",
      "towerDamage": "0xced5a4",
      "speed4": "0x1983ae8",
      "autoKill": "0xcdc3fc",
      "autoWin": "0x195e118"
    }
];

export default function handler(req, res) {
  res.status(200).json(FEATURES);
}
