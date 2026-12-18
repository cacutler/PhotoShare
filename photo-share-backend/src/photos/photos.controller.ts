import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile, ParseFilePipe, MaxFileSizeValidator, FileTypeValidator } from '@nestjs/common';
import { PhotosService } from './photos.service.js';
import { CreatePhotoDto } from './dto/create-photo.dto.js';
import { UpdatePhotoDto } from './dto/update-photo.dto.js';
import { memoryStorage } from 'multer';
import { FileInterceptor } from '@nestjs/platform-express';
@Controller('photos')
export class PhotosController {
  constructor(private readonly photosService: PhotosService) {}
  @Post('upload')
  @UseInterceptors(FileInterceptor('file', { storage: memoryStorage() })) uploadPhoto(@UploadedFile(new ParseFilePipe({validators: [new MaxFileSizeValidator({ maxSize: 5 * 1024 * 1024 }), new FileTypeValidator({fileType: '.(png|jpeg|jpg|webp)'})]})) file: Express.Multer.File, @Body('userId') userId: string) {
    return this.photosService.create({userId: +userId, data: file.buffer, mimeType: file.mimetype, originalName: file.originalname});
  }
  @Post()
  create(@Body() createPhotoDto: CreatePhotoDto) {
    return this.photosService.create({userId: createPhotoDto.userId, data: Buffer.from(createPhotoDto.data, 'base64'), mimeType: createPhotoDto.mimeType, originalName: createPhotoDto.originalName});
  }
  @Get()
  findAll() {
    return this.photosService.findAll();
  }
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.photosService.findOne(+id);
  }
  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePhotoDto: UpdatePhotoDto) {
    return this.photosService.update(+id, updatePhotoDto);
  }
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.photosService.remove(+id);
  }
}