const RESPONSE_DATA = {
	"key": "eyJ0eXBlIjoicGVybWFuZW50IiwiaWQiOiIyZTEwOWJlZCIsIm5hbWUiOiJvcmRlcjE2NDNfMSIsInRpZXIiOiJwcm8iLCJleHAiOm51bGx9.ekp_j9diBqQvYbuPkkr8LSp0I3BLcfv5El4DSkP8qEWdUoCdmn1nivfhhDWgiTqAJlFeJgckKt3Kql4BB1m5LA",
	"hwid": "E473-0871-B161-40BC",
	"ver": "4.6.11"
}

export default function handler(req, res) {
  res.status(200).json(RESPONSE_DATA);
}
