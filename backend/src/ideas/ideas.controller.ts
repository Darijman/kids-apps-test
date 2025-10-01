import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { IdeasService } from './ideas.service';
import { Idea } from './idea.entity';
import { CustomParseIntPipe } from 'src/common/pipes/customParseIntPipe/CustomParseIntPipe';
import { CreateIdeaDto } from './createIdea.dto';

@Controller('ideas')
export class IdeasController {
  constructor(private readonly ideasService: IdeasService) {}

  @Get()
  async getAllIdeas(): Promise<Idea[]> {
    return await this.ideasService.getAllIdeas();
  }

  @Get(':ideaId')
  async getIdeaById(@Param('ideaId', new CustomParseIntPipe('Idea ID')) ideaId: number): Promise<Idea> {
    return await this.ideasService.getIdeaById(ideaId);
  }

  @Post()
  async createIdea(@Body() dto: CreateIdeaDto): Promise<Idea> {
    return this.ideasService.createIdea(dto);
  }
}
