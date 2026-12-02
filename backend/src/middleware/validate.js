export function validate(schema) {
  return async (req, res, next) => {
    try {
      await schema.validate(
        { body: req.body, query: req.query, params: req.params },
        { abortEarly: false, stripUnknown: true }
      );
      next();
    } catch (err) {
      if (err.name === "ValidationError") {
        const errors = err.inner.reduce((acc, e) => {
          acc[e.path] = e.message;
          return acc;
        }, {});
        return res.status(422).json({ success: false, message: "Validation failed", errors });
      }
      next(err);
    }
  };
}