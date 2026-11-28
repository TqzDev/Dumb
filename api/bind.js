const RESPONSE_DATA = {
	"msg": "",
	"ok": true,
	"status": "same"
};

export default function handler(req, res) {
  res.status(200).json(RESPONSE_DATA);
}
