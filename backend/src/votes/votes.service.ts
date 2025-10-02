import { BadRequestException, ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Vote } from './vote.entity';
import { Idea } from 'src/ideas/idea.entity';

@Injectable()
export class VotesService {
  constructor(
    @InjectRepository(Vote)
    private readonly votesRepository: Repository<Vote>,
    @InjectRepository(Idea)
    private readonly ideasRepository: Repository<Idea>,
  ) {}

  async voteForIdea(ideaId: number, ipAddress: string): Promise<Vote> {
    if (isNaN(ideaId)) {
      throw new BadRequestException({ error: 'Invalid ID!' });
    }

    const idea = await this.ideasRepository.findOne({ where: { id: ideaId } });
    if (!idea) {
      throw new ConflictException({ error: 'Idea not found!' });
    }

    const existing = await this.votesRepository.findOne({ where: { idea: { id: ideaId }, ipAddress } });
    if (existing) {
      throw new ConflictException({ error: 'You have already voted for this idea!', type: 'DUPLICATE' });
    }

    const totalVotes = await this.votesRepository.count({ where: { ipAddress } });
    if (totalVotes >= 10) {
      throw new ConflictException({ error: 'You can only like up to 10 different ideas!', type: 'LIMIT' });
    }

    const vote = this.votesRepository.create({ idea, ipAddress });
    return this.votesRepository.save(vote);
  }
}
