import { Controller, Get } from '@nestjs/common';

@Controller('rooms')
export class RoomsController {
  @Get()
  findAll() {
    return [
      { id: 1, name: 'Ruang Diskusi A', capacity: 10, status: 'Available' },
      { id: 2, name: 'Ruang Rapat B', capacity: 25, status: 'Full' },
    ];
  }
}