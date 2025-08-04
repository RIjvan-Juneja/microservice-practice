import {TypeOrmModuleOptions} from '@nestjs/typeorm';

export const config: TypeOrmModuleOptions = {
    type: 'postgres',
    port: 5433,
    username: "postgres",
    password: "password",
    database: "paymentapp",
    host: '172.17.0.6',
    entities: ["dist/**/*.entity{.ts,.js}"],
    synchronize: true,
    retryAttempts: 100,
    retryDelay: 5000
}