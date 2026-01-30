import { Body, Controller, Get, Post, Version } from '@nestjs/common';
import { AuthService } from './auth.service';
import { ValidationPipe } from 'src/common/pipes/vadilation.pipe';
import { AuthRequestDto } from './auth.request.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Version('1')
  @Get('hello')
  getHello(): string {
    return this.authService.getHello();
  }

  @Post('login')
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  login(@Body(new ValidationPipe()) request: AuthRequestDto) {
    return this.authService.login();
  }
}
