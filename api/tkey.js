const RESPONSE_DATA = {
  "k": "+cHkbz0x+ChgIHuJjVyH1rsNrw8PFsyxz3L79moapkE=.3921",
  "ok": true
};

export default function handler(req, res) {
  res.status(200).json(RESPONSE_DATA);
}
