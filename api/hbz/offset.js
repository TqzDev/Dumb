const FEATURES = [
  {
    "feature_name": "speed1",
    "offset_value": "0x1983ae8"
  },
  {
    "feature_name": "speed2",
    "offset_value": "0x1983ae8"
  },
  {
    "feature_name": "speed4",
    "offset_value": "0x1983ae8"
  },
  {
    "feature_name": "speed6",
    "offset_value": "0x1983ae8"
  },
  {
    "feature_name": "autoWin",
    "offset_value": "0x195e118"
  },
  {
    "feature_name": "autoKill",
    "offset_value": "0xcdc3fc"
  },
  {
    "feature_name": "antiReport",
    "offset_value": "0x7319d0"
  },
  {
    "feature_name": "highDamage",
    "offset_value": "0xced55c,0xced560,0xced5a4"
  },
  {
    "feature_name": "noCooldown",
    "offset_value": "0xc8941c"
  },
  {
    "feature_name": "extendRange",
    "offset_value": "0xc10c38"
  },
  {
    "feature_name": "towerDamage",
    "offset_value": "0xced5a4"
  },
  {
    "feature_name": "noRocketDamage",
    "offset_value": "0xc6bf3c"
  },
  {
    "feature_name": "noMineralCooldown",
    "offset_value": "0xb93558"
  }
];

export default function handler(req, res) {
  res.status(200).json(FEATURES);
}
