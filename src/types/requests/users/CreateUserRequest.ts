import { Request } from 'express'
import { CreateUserDto } from '../../../dtos/CreateUser.dto'
import { CreateUserQueryParams } from '../../queries/users/CreateUserQueryParams'

export type CreateUserRequest = Request<
  {}, // params
  {}, // response body
  CreateUserDto, // request body
  CreateUserQueryParams // query
>