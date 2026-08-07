import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as sql from 'mssql/msnodesqlv8';

@Injectable()
export class DatabaseService implements OnModuleInit {
  private pool!: sql.ConnectionPool;

  constructor(
    private readonly config: ConfigService,
  ) {}

  async onModuleInit() {
    this.pool = await new sql.ConnectionPool({
      server: this.config.get<string>('DB_SERVER')!,
      database: this.config.get<string>('DB_DATABASE')!,

      driver: 'msnodesqlv8',

      options: {
        trustedConnection: true,
        trustServerCertificate: true,
      },
    }).connect();

    console.log('✅ SQL Server Connected');
  }

  getPool(): sql.ConnectionPool {
    return this.pool;
  }

  async executeProcedure(
    procedure: string,
    parameters: Record<string, any>,
  ) {
    const request = this.pool.request();

    Object.entries(parameters).forEach(([key, value]) => {
      request.input(key, value);
    });

    const result = await request.execute(procedure);

    return result.recordset;
  }
}