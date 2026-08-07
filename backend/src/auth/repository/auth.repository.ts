import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../../database/database.service';

@Injectable()
export class AuthRepository {

  constructor(
    private readonly database: DatabaseService,
  ) {}

  async login(
    organization: string,
    username: string,
    password: string,
  ) {

    return await this.database.executeProcedure(
      'usp_Login',
      {
        OrganizationCode: organization,
        Username: username,
        Password: password,
      },
    );

  }

}