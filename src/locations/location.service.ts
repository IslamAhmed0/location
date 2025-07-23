import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Location } from './entities/location.entity';
import { Repository } from 'typeorm';
import { CreateLocationDto } from './dto/create-location.dto';
import { TagsService } from '../tags/tag.service';
import { LocationGateway } from '../websocket/location.gateway';

@Injectable()
export class LocationsService {
  private cache: Location[] | null = null;

  constructor(
    @InjectRepository(Location)
    private locationRepo: Repository<Location>,

    private readonly tagsService: TagsService,
    private readonly locationGateway: LocationGateway,
  ) {}

  async createLocation(dto: CreateLocationDto): Promise<Location> {
    const tags = await this.tagsService.findOrCreateTags(dto.tags);

    const location = this.locationRepo.create({
      name: dto.name,
      latitude: dto.latitude,
      longitude: dto.longitude,
      tags,
    });

    const saved = await this.locationRepo.save(location);
    this.cache = null;

    this.locationGateway.broadcastNewLocation({
      ...saved,
      mapUrl: `https://www.google.com/maps?q=${saved.latitude},${saved.longitude}`,
    });
    return saved;
  }

  async getAllLocations(): Promise<any[]> {
    if (this.cache) return this.cache.map((loc) => this.formatLocation(loc));

    const locations = await this.locationRepo.find({ relations: ['tags'] });
    this.cache = locations;
    return locations.map((loc) => this.formatLocation(loc));
  }

  async deleteLocation(id: number): Promise<void> {
    await this.locationRepo.delete(id);
    this.cache = null; // clear cache
  }

  private formatLocation(loc: Location) {
    return {
      ...loc,
      mapUrl: `https://www.google.com/maps?q=${loc.latitude},${loc.longitude}`,
    };
  }
}
