import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { CreateItemDto } from './dto/create-item.dto';
import { UpdateItemDto } from './dto/update-item.dto';
import { Item } from './entities/item.entity';

@Injectable()
export class ItemsService {
  private items: Item[] = [
    {
      id: randomUUID(),
      name: 'Item 1',
      description: 'Description for Item 1',
      createdAt: new Date(),
    },
    {
      id: randomUUID(),
      name: 'Item 2',
      description: 'Description for Item 2',
      createdAt: new Date(),
    },
  ];

  create(createItemDto: CreateItemDto): Item {
    const newItem: Item = {
      id: randomUUID(),
      ...createItemDto,
      createdAt: new Date(),
    };
    this.items.push(newItem);
    return newItem;
  }

  findAll(): Item[] {
    return this.items;
  }

  findOne(id: string): Item {
    const item = this.items.find((item) => item.id === id);
    if (!item) {
      throw new NotFoundException(`Item with ID ${id} not found`);
    }
    return item;
  }

  update(id: string, updateItemDto: UpdateItemDto): Item {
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

  remove(id: string): Item {
    const itemIndex = this.items.findIndex((item) => item.id === id);
    if (itemIndex === -1) {
      throw new NotFoundException(`Item with ID ${id} not found`);
    }

    return this.items.splice(itemIndex, 1)[0];
  }
}
