import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Vote } from './vote.entity';
import { VotesService } from './votes.service';
import { VotesController } from './votes.controller';
import { Idea } from 'src/ideas/idea.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Vote, Idea])],
  providers: [VotesService],
  controllers: [VotesController],
})
export class VotesModule {}
