import Joi from "@hapi/joi";
import { RegisterDto } from "../dtos/auth/Register.dto";
import { LoginDto } from "../dtos/auth/Login.dto";

function registerValidation(data: RegisterDto) {
  const schema = Joi.object({
    firstname: Joi.string().required(),
    lastname: Joi.string().required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
  });

  return schema.validate(data);
}

function loginValidation(data: LoginDto) {
  const schema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
  });

  return schema.validate(data);
}

export { registerValidation, loginValidation };
