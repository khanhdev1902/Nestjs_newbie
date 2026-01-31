import {
  Body,
  Controller,
  Get,
  Post,
  UseGuards,
  Version,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { ValidationPipe } from 'src/common/pipes/vadilation.pipe';
import { AuthRequestDto } from './auth.request.dto';
import { AuthGuard } from '@nestjs/passport';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Version('1')
  @Get('hello')
  getHello(): string {
    return this.authService.getHello();
  }

  @UseGuards(AuthGuard('local'))
  @Post('login')
  login(@Body(new ValidationPipe()) request: AuthRequestDto): unknown {
    try {
      return this.authService.authenticate(request);
    } catch (error) {
      console.error('Login error:', error);
      return { message: 'An error occurred during login.' };
    }
  }
}
