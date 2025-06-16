import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UserService } from 'src/user/user.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly usersService: UserService,
  ) {}

  async validateUser(email: string, password: string): Promise<any> {
    const user = await this.usersService.findUserByEmail(email);
    if (!user) {
      return null;
    }
    const { password: userPassword } = user;
    const isPasswordValid = await this.validatePassword(password, userPassword);
    if (isPasswordValid) {
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  async validatePassword(
    password: string,
    hashedPassword: string,
  ): Promise<boolean> {
    return await bcrypt.compare(password, hashedPassword);
  }

  async login(user: { id: string; email: string }) {
    const fullUser = await this.usersService.getUserById(user.id);
    this.usersService.updateUser(user.id, { lastConnected: new Date() });

    if (!fullUser) {
      throw new Error('User not found');
    }

    const payload = {
      sub: fullUser.id,
      email: fullUser.email,
      firstname: fullUser.firstname,
      lastname: fullUser.lastname,
      role: fullUser.role,
    };

    return {
      access_token: this.jwtService.sign(payload),
    };
  }

  async verifyJwtToken(token: string): Promise<any> {
    try {
      const decoded = this.jwtService.verify(token);
      return decoded;
    } catch (error) {
      console.error('JWT verification failed', error);
      return null;
    }
  }
}
