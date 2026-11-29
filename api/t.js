export default function handler(req, res) {
  res.statusCode = 204;
  res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
  res.setHeader("Date", "Wed, 01 Jan 2020 00:00:00 GMT");
  res.end();
}
