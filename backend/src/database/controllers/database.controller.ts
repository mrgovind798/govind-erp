import { Controller, Get } from '@nestjs/common';
import { DatabaseService } from '../database.service';

@Controller('database')
export class DatabaseController {

  constructor(
    private readonly databaseService: DatabaseService
  ) {}

@Get('test')
async testDatabase() {
  return {
    success: true,
    message: 'Database Module Loaded Successfully',
  };
}

}