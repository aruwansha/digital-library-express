import Joi from "@hapi/joi";
import { CreateBookDto } from "../dtos/books/CreateBook.dto";

function bookValidation(data: CreateBookDto) {
  const schema = Joi.object({
    isbn: Joi.string().required(),
    title: Joi.string().required(),
    year: Joi.number().required(),
  });

  return schema.validate(data);
}

export { bookValidation };
