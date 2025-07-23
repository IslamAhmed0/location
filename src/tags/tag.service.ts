import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Tag } from './entities/tag.entity';

@Injectable()
export class TagsService {
  constructor(
    @InjectRepository(Tag)
    private readonly tagRepo: Repository<Tag>
  ) {}

  async findOrCreateTags(labels: string[]): Promise<Tag[]> {
    const existing = await this.tagRepo.find({ where: { label: In(labels) } });
    const existingLabels = existing.map(tag => tag.label);
    const newLabels = labels.filter(label => !existingLabels.includes(label));

    const newTags = this.tagRepo.create(newLabels.map(label => ({ label })));
    await this.tagRepo.save(newTags);

    return [...existing, ...newTags];
  }
}
