import { ConfigService, registerAs } from '@nestjs/config';
import { LoggerOptions } from 'typeorm';

export const DataSourceConfig = registerAs('dataSourceConfig', () => {
  const configService = new ConfigService();
  return {
    host: configService.getOrThrow<string>('DEFAULT_DB_HOST'),
    port: configService.getOrThrow<number>('DEFAULT_DB_PORT'),
    username: configService.getOrThrow<string>('DEFAULT_DB_USERNAME'),
    password: configService.getOrThrow<string>('DEFAULT_DB_PASSWORD'),
    database: configService.getOrThrow<string>('DEFAULT_DB_NAME'),
    logging: configService.getOrThrow<LoggerOptions>(
      'DEFAULT_DB_LOGGING',
      false,
    ),
    ssl: configService.getOrThrow<string | boolean>('DEFAULT_DB_SSL', false),
  };
});
