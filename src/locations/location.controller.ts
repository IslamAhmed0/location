

import { Controller, Post, Body, Get, Delete, Param, UsePipes, ValidationPipe } from '@nestjs/common';
import { CreateLocationDto } from './dto/create-location.dto';
import { LocationsService } from './location.service';
import { ApiTags } from '@nestjs/swagger';

@Controller('locations')
@ApiTags('locations')

export class LocationsController {
  constructor(private readonly locationsService: LocationsService) {}

  @Post()
  @UsePipes(new ValidationPipe({ whitelist: true }))
  async create(@Body() dto: CreateLocationDto) {
    return this.locationsService.createLocation(dto);
  }

  @Get()
  async findAll() {
    return this.locationsService.getAllLocations();
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    return this.locationsService.deleteLocation(+id);
  }
}
