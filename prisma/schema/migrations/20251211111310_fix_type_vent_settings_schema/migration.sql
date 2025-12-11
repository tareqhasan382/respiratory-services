/*
  Warnings:

  - You are about to drop the column `peed` on the `vent_settings` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "vent_settings" DROP COLUMN "peed",
ADD COLUMN     "peep" TEXT;
