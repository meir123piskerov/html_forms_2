function middleware(req, res, next) {
  if (req.body) {
    return next();
  } else {
    res.status(401).send("missing fields");
  }
}
export default middleware;
