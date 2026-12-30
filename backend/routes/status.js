export function statusRoute(req, res) {
  res.json({
    app: "Vindhya Network",
    status: "online",
    message: "Backend service is available"
  });
}
