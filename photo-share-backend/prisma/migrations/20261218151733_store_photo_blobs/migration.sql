/*
  Warnings:

  - You are about to drop the column `file` on the `Photo` table. All the data in the column will be lost.
  - Added the required column `data` to the `Photo` table without a default value. This is not possible if the table is not empty.
  - Added the required column `mimeType` to the `Photo` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `Photo` DROP COLUMN `file`,
    ADD COLUMN `data` LONGBLOB NOT NULL,
    ADD COLUMN `mimeType` VARCHAR(191) NOT NULL,
    ADD COLUMN `originalName` VARCHAR(191) NULL;
