const validate = (schema) => async (req, res, next) => {
  try {
    const parsebody = await schema.parseAsync(req.body);
    req.body = parsebody;
    next();
  } catch (error) {
    const message = error.issues[0].message;
    const status = 422;
    const newError = { message, status };
    next(newError);
  }
};

module.exports = validate;
