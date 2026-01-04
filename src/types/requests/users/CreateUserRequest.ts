import { Request } from 'express'
import { CreateUserDto } from '../../../dtos/users/CreateUser.dto'

export type CreateUserRequest = Request<
  {}, // params
  {}, // response body
  CreateUserDto, // request body
  {} // query
>