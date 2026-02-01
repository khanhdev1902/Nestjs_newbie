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

  // @UseGuards(AuthGuard('local'))
  @Post('login')
  login(@Body(new ValidationPipe()) request: AuthRequestDto): unknown {
    console.log('Login endpoint called');
    try {
      return this.authService.authenticate(request);
    } catch (error) {
      console.error('Login error:', error);
    }
  }
}
