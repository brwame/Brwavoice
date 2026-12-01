exports.check = (event) => {
  const pw = process.env.APP_PASSWORD;
  if (!pw) return null;
  if ((event.headers["x-app-password"] || "") !== pw)
    return exports.json(401, { error: "وشەی نهێنی هەڵەیە" });
  return null;
};
exports.json = (code, obj) => ({
  statusCode: code,
  headers: { "content-type": "application/json" },
  body: JSON.stringify(obj),
});
