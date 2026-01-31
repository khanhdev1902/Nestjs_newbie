import { Injectable } from '@nestjs/common';
import { AuthRequestDto } from './auth.request.dto';
import { PrismaService } from 'src/prisma.service';
import { UserWithoutPassword } from '../users/user.interface';
import bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
  constructor(private readonly prismaService: PrismaService) {}
  getHello(): string {
    return 'Hello World!';
  }
  authenticate(resquest: AuthRequestDto): string {
    console.log(resquest);
    return 'Login successful';
  }

  async validateUser(
    email: string,
    password: string,
  ): Promise<UserWithoutPassword | null> {
    console.log(email, password);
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
