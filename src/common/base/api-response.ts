import { ApiResponseKey } from '../enums/api-response-key.enum';
import { HttpStatus } from '@nestjs/common';

export class ApiResponse {
  private static getTimestamp(): string {
    return new Date().toISOString();
  }
  static ok<T>(
    data: T,
    message: string = '',
    statusCode: HttpStatus = HttpStatus.OK,
  ): Record<string, unknown> {
    return {
      [ApiResponseKey.SUCCESS]: true,
      [ApiResponseKey.STATUS]: HttpStatus[statusCode],
      [ApiResponseKey.CODE]: statusCode,
      [ApiResponseKey.DATA]: data,
      [ApiResponseKey.MESSAGE]: message,
      [ApiResponseKey.TIMESTAMP]: this.getTimestamp(),
    };
  }
  static error<T>(
    error: T,
    message: string = '',
    statusCode: HttpStatus = HttpStatus.INTERNAL_SERVER_ERROR,
  ): Record<string, unknown> {
    return {
      [ApiResponseKey.SUCCESS]: false,
      [ApiResponseKey.STATUS]: HttpStatus[statusCode],
      [ApiResponseKey.CODE]: statusCode,
      [ApiResponseKey.ERROR]: error,
      [ApiResponseKey.MESSAGE]: message,
      [ApiResponseKey.TIMESTAMP]: this.getTimestamp(),
    };
  }

  static message(
    message: string,
    statusCode: HttpStatus = HttpStatus.INTERNAL_SERVER_ERROR,
  ): Record<string, unknown> {
    return {
      [ApiResponseKey.SUCCESS]:
        statusCode === HttpStatus.OK || statusCode === HttpStatus.CREATED,
      [ApiResponseKey.STATUS]: HttpStatus[statusCode],
      [ApiResponseKey.CODE]: statusCode,
      [ApiResponseKey.MESSAGE]: message,
      [ApiResponseKey.TIMESTAMP]: this.getTimestamp(),
    };
  }
}
