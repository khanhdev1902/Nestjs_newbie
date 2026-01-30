import { Controller, Get, Version } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Version('1')
  @Get('hello')
  getHello(): string {
    return this.authService.getHello();
  }
}
