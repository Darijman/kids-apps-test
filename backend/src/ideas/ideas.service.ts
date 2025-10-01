import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Idea } from './idea.entity';
import { CreateIdeaDto } from './createIdea.dto';

@Injectable()
export class IdeasService {
  constructor(
    @InjectRepository(Idea)
    private readonly ideasRepository: Repository<Idea>,
  ) {}

  async getAllIdeas(): Promise<Idea[]> {
    return await this.ideasRepository
      .createQueryBuilder('idea')
      .leftJoin('idea.votes', 'vote')
      .groupBy('idea.id')
      .orderBy('COUNT(vote.id)', 'DESC')
      .getMany();
  }

  async getIdeaById(ideaId: number): Promise<Idea> {
    if (isNaN(ideaId)) {
      throw new BadRequestException({ error: 'Invalid ID!' });
    }

    const idea = await this.ideasRepository.findOne({ where: { id: ideaId }, relations: ['votes'] });
    if (!idea) {
      throw new NotFoundException({ error: 'Idea not found!' });
    }
    return idea;
  }

  async createIdea(dto: CreateIdeaDto): Promise<Idea> {
    const idea = this.ideasRepository.create(dto);
    return await this.ideasRepository.save(idea);
  }
}
