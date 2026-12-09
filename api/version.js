const RESPONSE_DATA = {
	"multi": {
		"note": "CookieGame v4.7.12 Repack",
		"url": "-",
		"version": "4.7.12"
	},
	"pro": {
		"note": "CookieGame v4.7.12 Repack",
		"url": "-",
		"version": "4.7.12"
	},
	"std": {
		"note": "CookieGame v4.7.12 Repack",
		"version": "4.7.12"
	}
};

export default function handler(req, res) {
  res.status(200).json(RESPONSE_DATA);
}
