
export default async function handler(req, res) {
  const target = "https://cookie.free.beeceptor.com";

  try {
    const url = new URL(req.url, target);
    const destination = `${target}${url.pathname}${url.search}`;

    const headers = { ...req.headers };
    delete headers.host;
    delete headers.connection;
    delete headers["content-length"];

    const response = await fetch(destination, {
      method: req.method,
      headers,
      body: ["GET", "HEAD"].includes(req.method)
        ? undefined
        : req,
      redirect: "manual",
      duplex: "half"
    });

    res.status(response.status);

    response.headers.forEach((value, key) => {
      if (!["transfer-encoding", "connection"].includes(key.toLowerCase())) {
        res.setHeader(key, value);
      }
    });

    const data = Buffer.from(await response.arrayBuffer());
    res.end(data);

  } catch (error) {
    res.status(502).json({
      msg: error.message,
      ok: false,
      status: "error"
    });
  }
}
