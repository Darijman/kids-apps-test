import { DataSource } from 'typeorm';
import * as dotenv from 'dotenv';
import { Idea } from './ideas/idea.entity';
import { Vote } from './votes/vote.entity';

dotenv.config();

export const AppDataSource = new DataSource({
  type: 'mysql',
  host: process.env.DATABASE_HOST,
  port: parseInt(process.env.DATABASE_PORT || '3306', 10),
  username: process.env.DATABASE_USER,
  password: process.env.MYSQL_ROOT_PASSWORD,
  database: process.env.MYSQL_DATABASE,
  entities: [Idea, Vote],
  synchronize: false,
  timezone: 'Z',
});
