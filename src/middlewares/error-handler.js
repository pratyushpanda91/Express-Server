import NotFoundError from "../errors/not-found-error.js";

export default function errorHandler(err, req, res, next) {
  //Not found Error
  if (err instanceof NotFoundError) {
    return res.status(err.statusCode).send({ errors: err.serializeErrors() });
  }

  //default error
  res.status(500).send({ errors: [{ message: "Something went wrong" }] });
}
