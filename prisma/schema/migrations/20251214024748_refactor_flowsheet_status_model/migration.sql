/*
  Warnings:

  - You are about to alter the column `vent` on the `flowsheet_status` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(50)`.
  - You are about to alter the column `t_hme` on the `flowsheet_status` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(50)`.
  - You are about to alter the column `pmv` on the `flowsheet_status` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(50)`.
  - You are about to alter the column `wotv` on the `flowsheet_status` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(50)`.
  - You are about to alter the column `tcam` on the `flowsheet_status` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(50)`.

*/
-- AlterTable
ALTER TABLE "flowsheet_status" ALTER COLUMN "vent" SET DATA TYPE VARCHAR(50),
ALTER COLUMN "t_hme" SET DATA TYPE VARCHAR(50),
ALTER COLUMN "pmv" SET DATA TYPE VARCHAR(50),
ALTER COLUMN "wotv" SET DATA TYPE VARCHAR(50),
ALTER COLUMN "tcam" SET DATA TYPE VARCHAR(50);
