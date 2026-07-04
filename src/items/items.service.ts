import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateItemDto, ItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';

@Injectable()
export class ItemsService {
  private items: ItemDto[] = [
    {
      id: 1,
      name: 'Item 1',
      description: 'Description for Item 1',
      createdAt: new Date(),
    },
    {
      id: 2,
      name: 'Item 2',
      description: 'Description for Item 2',
      createdAt: new Date(),
    },
  ];

  create(createItemDto: CreateItemDto) {
    return this.items.push({
      id: this.items.length + 1,
      name: createItemDto.name,
      description: createItemDto.description,
      createdAt: new Date(),
    });
  }

  findAll() {
    return this.items;
  }

  findOne(id: number) {
    const item = this.items.find((item) => item.id === id);
    if (!item) {
      throw new NotFoundException(`Item with ID ${id} not found`);
    }
    return item;
  }

  update(id: number, updateItemDto: UpdateItemDto) {
    const itemIndex = this.items.findIndex((item) => item.id === id);
    if (itemIndex === -1) {
      throw new NotFoundException(`Item with ID ${id} not found`);
    }

    const updatedItem = {
      ...this.items[itemIndex],
      ...updateItemDto,
    };

    this.items[itemIndex] = updatedItem;
    return updatedItem;
  }

  remove(id: number) {
    const itemIndex = this.items.findIndex((item) => item.id === id);
    if (itemIndex === -1) {
      throw new NotFoundException(`Item with ID ${id} not found`);
    }

    return this.items.splice(itemIndex, 1)[0];
  }
}
