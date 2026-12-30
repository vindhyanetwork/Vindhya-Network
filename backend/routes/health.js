export function healthRoute(req, res) {
  res.json({
    success: true,
    app: "Vindhya Network",
    backend: "running",
    timestamp: new Date().toISOString()
  });
}
