import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { IdeasModule } from './ideas/ideas.module';
import { Idea } from './ideas/idea.entity';
import { Vote } from './votes/vote.entity';
import { VotesModule } from './votes/votes.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'mysql',
        host: config.get('DATABASE_HOST'),
        port: config.get<number>('DATABASE_PORT'),
        username: config.get('DATABASE_USER'),
        password: config.get('MYSQL_ROOT_PASSWORD'),
        database: config.get('MYSQL_DATABASE'),
        entities: [Idea, Vote],
        synchronize: true,
        timezone: 'Z',
      }),
    }),
    IdeasModule,
    VotesModule,
  ],
})
export class AppModule {}
