const errorMiddleware = (error, req, res, next) => {
  const status = error.status || 500;
  const message = error.message || "Backend Error";
  const ExtraDetails = error.ExtraDetails || "Error From Backend";

  res.status(status).json({ message, ExtraDetails });
};

module.exports = errorMiddleware;
