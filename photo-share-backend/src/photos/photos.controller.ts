import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile, ParseFilePipe, MaxFileSizeValidator, FileTypeValidator } from '@nestjs/common';
import { PhotosService } from './photos.service.js';
import { CreatePhotoDto } from './dto/create-photo.dto.js';
import { UpdatePhotoDto } from './dto/update-photo.dto.js';
import {diskStorage} from 'multer';
import { extname } from 'path';
import { FileInterceptor } from '@nestjs/platform-express';
@Controller('photos')
export class PhotosController {
  constructor(private readonly photosService: PhotosService) {}
  @Post('upload')
  @UseInterceptors(FileInterceptor('file', {storage: diskStorage({destination: './uploads', filename: (req, file, callback) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    callback(null, `${uniqueSuffix}${extname(file.originalname)}`);
  }})}))
  uploadPhoto(@UploadedFile(new ParseFilePipe({validators: [new MaxFileSizeValidator({maxSize: 5 * 1024 * 1024}), new FileTypeValidator({fileType: '.(png|jpeg|jpg|webp)'})]})) file: Express.Multer.File, @Body('userId') userId: string) {
    return this.photosService.create({url: `/uploads/${file.filename}`, userId: +userId});
  }
  @Post()
  create(@Body() createPhotoDto: CreatePhotoDto) {
    return this.photosService.create(createPhotoDto);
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