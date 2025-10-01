import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { IdeasService } from './ideas.service';
import { IdeasController } from './ideas.controller';
import { Idea } from './idea.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Idea])],
  providers: [IdeasService],
  controllers: [IdeasController],
})
export class IdeasModule {}
