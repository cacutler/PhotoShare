import { Injectable } from '@nestjs/common';
import { CreateAlbumDto } from './dto/create-album.dto.js';
import { UpdateAlbumDto } from './dto/update-album.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class AlbumsService {
  constructor(private readonly prisma: PrismaService) {}

  create(createAlbumDto: CreateAlbumDto) {
    return this.prisma.album.create({data: createAlbumDto});
  }

  findAll() {
    return this.prisma.album.findMany();
  }

  findOne(id: number) {
    return this.prisma.album.findUnique({where: {id}});
  }

  update(id: number, updateAlbumDto: UpdateAlbumDto) {
    return this.prisma.album.update({where: {id}, data: updateAlbumDto});
  }

  remove(id: number) {
    return this.prisma.album.delete({where: {id}});
  }
}
