import { Injectable } from '@nestjs/common';
import { AuthRepository } from './repository/auth.repository';
import { JwtTokenService } from './jwt.service';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {

  constructor(
    private readonly authRepository: AuthRepository,
    private readonly jwtService: JwtTokenService,
  ) {}

  async login(loginDto: LoginDto) {

    const users = await this.authRepository.login(
      loginDto.organization,
      loginDto.username,
      loginDto.password,
    );

    if (users.length === 0) {
      return {
        success: false,
        message: 'Invalid Username or Password',
      };
    }

    const user = users[0];

    const token = this.jwtService.generateToken({
      userId: user.UserId,
      username: user.Username,
      organizationId: user.OrganizationId,
    });

    return {
      success: true,
      message: 'Login Successful',
      token,
      user,
    };

  }

}