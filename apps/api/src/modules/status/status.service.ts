import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';

@Injectable()
export class StatusService {
  constructor(@InjectDataSource() private readonly dataSource: DataSource) {}

  async getStatus() {
    let db: 'ok' | 'unreachable' = 'ok';
    try {
      await this.dataSource.query('SELECT 1');
    } catch {
      db = 'unreachable';
    }
    return { status: db === 'ok' ? 'ok' : 'degraded', db, timestamp: new Date().toISOString() };
  }
}
