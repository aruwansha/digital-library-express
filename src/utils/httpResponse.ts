import { Response } from "express";

/**
 * Standard Interface for all API responses
 */
export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: any;
}

/**
 * Helper to send success responses
 */
export const sendSuccess = <T>(
  res: Response,
  data: T,
  message: string = "Success",
  statusCode: number = 200
): Response<ApiResponse<T>> => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

/**
 * Helper to send error responses
 */
export const sendError = (
  res: Response,
  message: string,
  error: any = null,
  statusCode: number = 500
): Response<ApiResponse<null>> => {
  return res.status(statusCode).json({
    success: false,
    message,
    error: error instanceof Error ? error.message : error,
  });
};