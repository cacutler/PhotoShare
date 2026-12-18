import { Injectable } from '@nestjs/common';
import { UpdatePhotoDto } from './dto/update-photo.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
@Injectable()
export class PhotosService {
  constructor(private readonly prisma: PrismaService) {}
  create(input: {
    userId: number;
    data: Buffer;
    mimeType: string;
    originalName?: string;
  }) {
    return this.prisma.photo.create({data: {...input, data: Uint8Array.from(input.data)}});
  }
  findAll() {
    return this.prisma.photo.findMany({select: {id: true, userId: true, albumId: true, mimeType: true, originalName: true}});
  }
  findOne(id: number) {
    return this.prisma.photo.findUniqueOrThrow({where: {id}});
  }
  update(id: number, updatePhotoDto: UpdatePhotoDto) {
    const { data: base64Data, ...metadata } = updatePhotoDto;
    const data = base64Data === undefined ? undefined : Uint8Array.from(Buffer.from(base64Data, 'base64'));
    return this.prisma.photo.update({where: { id }, data: {...metadata, ...(data === undefined ? {} : { data })}});
  }
  remove(id: number) {
    return this.prisma.photo.delete({where: {id}});
  }
}