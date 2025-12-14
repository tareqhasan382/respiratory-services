/*
  Warnings:

  - You are about to drop the column `isTolerated` on the `flowsheet_status` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "flowsheet_status" DROP COLUMN "isTolerated";
