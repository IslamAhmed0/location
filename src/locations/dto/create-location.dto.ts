import { IsArray, IsNumber, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';


export class CreateLocationDto {
  @IsString()
  @ApiProperty({ description: 'Name of the location', example: 'Central Park' })
  name: string;

  @IsNumber()
  @ApiProperty({ description: 'Latitude of the location', example: 40.785091 })
  latitude: number;

  @IsNumber()
  @ApiProperty({ description: 'Longitude of the location', example: -73.968285 })
  longitude: number;

  @IsArray()
  @ApiProperty({
    description: 'Tags associated with the location',
    type: [String],
    example: ['park', 'nature', 'recreation'],
  })
  @IsString({ each: true })
  tags: string[];
}
