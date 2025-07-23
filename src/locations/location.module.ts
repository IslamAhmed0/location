import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Location } from './entities/location.entity';
import { LocationsController } from './location.controller';
import { LocationsService } from './location.service';
import { TagsModule } from '../tags/tag.module';
import { WebsocketModule } from '../websocket/websocket.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Location]),
    TagsModule,
    WebsocketModule
  ],
  controllers: [LocationsController],
  providers: [LocationsService],
})
export class LocationsModule {}
