import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateItemDto {
  @ApiProperty({ example: 'Item 1', description: 'The name of the item' })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({
    example: 'A beautiful watercolor painting',
    description: 'The description of the item',
  })
  @IsString()
  @IsOptional()
  description?: string;
}
