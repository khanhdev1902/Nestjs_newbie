import { Strategy } from 'passport-local';
import { PassportStrategy } from '@nestjs/passport';
import { HttpStatus, Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UserWithoutPassword } from '../users/user.interface';
import { ApiResponse } from 'src/common/base/api-response';

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
  constructor(private authService: AuthService) {
    super({ usernameField: 'email', passwordField: 'password' });
  }

  async validate(
    email: string,
    password: string,
  ): Promise<UserWithoutPassword | null> {
    const user = await this.authService.validateUser(email, password);
    if (!user) {
      throw new UnauthorizedException(
        ApiResponse.message(
          'Email hoặc mật khẩu không chính xác!',
          HttpStatus.UNAUTHORIZED,
        ),
      );
    }
    return user;
  }
}
