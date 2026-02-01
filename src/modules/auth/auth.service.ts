import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { AuthRequestDto } from './auth.request.dto';
import { PrismaService } from 'src/prisma.service';
import { UserWithoutPassword } from '../users/user.interface';
import bcrypt from 'bcryptjs';
import { ILoginResponse } from './auth.interface';

@Injectable()
export class AuthService {
  constructor(private readonly prismaService: PrismaService) {}
  getHello(): string {
    return 'Hello World!';
  }
  async authenticate(
    resquest: AuthRequestDto,
  ): Promise<string | UserWithoutPassword | ILoginResponse> {
    console.log('authenticate called');
    const user = await this.validateUser(resquest.email, resquest.password);
    if (!user) {
      throw new HttpException(
        'Email hoặc mật khẩu không chính xác !',
        HttpStatus.UNAUTHORIZED,
      );
    }
    return user;
  }

  async validateUser(
    email: string,
    password: string,
  ): Promise<UserWithoutPassword | null> {
    console.log('validateUser called');
    const user = await this.prismaService.user.findUnique({
      where: { email },
    });
    if (!user) return null;

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return null;

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password: _pw, ...result } = user;
    return result;
  }
}
