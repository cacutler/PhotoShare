export class CreatePhotoDto {
  userId: number;
  data: string;
  mimeType: string;
  originalName?: string;
}