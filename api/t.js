export default function handler(req, res) {
  res.setHeader("Date", "Wed, 01 Jan 2020 00:00:00 GMT");
  res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
  res.setHeader("Cache-Control", "no-store");
  res.status(204).end();
}
