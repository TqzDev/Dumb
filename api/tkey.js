const RESPONSE_DATA = {
  "k": "iTFJgxFsR+f4ilIugAXw1+camqowlfd1wobvDr8MMMc=.3921",
  "ok": true
};

export default function handler(req, res) {
  res.status(200).json(RESPONSE_DATA);
}
