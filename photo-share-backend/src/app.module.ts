import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { UsersModule } from './users/users.module.js';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { PhotosModule } from './photos/photos.module.js';
import { AlbumsModule } from './albums/albums.module.js';
@Module({
  imports: [
    PrismaModule,
    UsersModule,
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'uploads'),
      serveRoot: '/uploads'
    }),
    PhotosModule,
    AlbumsModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
