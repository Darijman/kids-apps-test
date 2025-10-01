import { Controller, Post, Param, Req } from '@nestjs/common';
import { VotesService } from './votes.service';
import { Vote } from './vote.entity';
import { Request } from 'express';
import { CustomParseIntPipe } from 'src/common/pipes/customParseIntPipe/CustomParseIntPipe';

@Controller('votes')
export class VotesController {
  constructor(private readonly votesService: VotesService) {}

  @Post(':ideaId')
  async voteForIdea(@Param('ideaId', new CustomParseIntPipe('Idea ID')) ideaId: number, @Req() req: Request): Promise<Vote> {
    const forwarded = req.headers['x-forwarded-for'] as string;
    const ip = forwarded?.split(',')[0].trim() || req.socket.remoteAddress || 'unknown';

    console.log(`req`, req);
    console.log(`forwarded`, forwarded);
    console.log(`ip`, ip);

    return this.votesService.voteForIdea(ideaId, ip);
  }
}
