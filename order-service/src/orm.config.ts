import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';

ConfigModule.forRoot({
  envFilePath: '../.env',
});

export const config: TypeOrmModuleOptions = {
  type: 'postgres',            
  port: 5432,                
  username: 'postgres',
  password: process.env.DATABASE_PASSWORD,
  database: 'orderapp',
  host: '127.0.0.1',
  entities: ['dist/**/*.entity{.ts,.js}'],
  synchronize: true,
  retryAttempts: 100,
  retryDelay: 5000,
};
