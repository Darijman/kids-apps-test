import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, Unique, UpdateDateColumn } from 'typeorm';
import { Idea } from 'src/ideas/idea.entity';

@Entity('votes')
@Unique(['ideaId', 'ipAddress'])
export class Vote {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Idea, (idea) => idea.votes, { onDelete: 'CASCADE' })
  idea: Idea;

  @Column()
  ideaId: number;

  @Column({ type: 'varchar', length: 45 })
  ipAddress: string;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;
}
