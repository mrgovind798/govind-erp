import { Module } from '@nestjs/common';

import { JwtModule } from '@nestjs/jwt';

import { ConfigModule } from '@nestjs/config';

import { DatabaseModule } from '../database/database.module';

import { AuthController } from './auth.controller';

import { AuthRepository } from './repository/auth.repository';

import { AuthService } from './auth.service';

import { JwtTokenService } from './jwt.service';

@Module({

  imports: [

    DatabaseModule,

    ConfigModule,

    JwtModule.register({

      secret: process.env.JWT_SECRET,

      signOptions: {

      expiresIn: '8h',

      },

    }),

  ],

  controllers: [

    AuthController,

  ],

  providers: [

    AuthService,

    AuthRepository,

    JwtTokenService,

  ],

  exports: [

    JwtTokenService,

  ],

})

export class AuthModule {}