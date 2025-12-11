-- CreateEnum
CREATE TYPE "PMVENUM" AS ENUM ('ON', 'OFF');

-- CreateEnum
CREATE TYPE "TrachCuffENUM" AS ENUM ('INFLATED', 'DEFLATED', 'CUFFLESS');

-- CreateEnum
CREATE TYPE "TrachCuffPressureEnum" AS ENUM ('CMH2O', 'MLT');

-- CreateEnum
CREATE TYPE "modeEnum" AS ENUM ('ACVC', 'SIMV', 'PSV', 'PCV', 'CPAP', 'ST', 'IVAPS', 'TRACHHME', 'COOLAEROSOLMIST');

-- AlterEnum
ALTER TYPE "MonitoringMode" ADD VALUE 'With_o2_bleed_in_lmin';

-- AlterTable
ALTER TABLE "alarms_parameters" ALTER COLUMN "status" DROP NOT NULL,
ALTER COLUMN "medication" DROP NOT NULL;

-- AlterTable
ALTER TABLE "flow_sheets" ADD COLUMN     "pmv" "PMVENUM",
ADD COLUMN     "trach_cuff" "TrachCuffENUM",
ADD COLUMN     "trach_cuff_pressure" "TrachCuffPressureEnum";

-- AlterTable
ALTER TABLE "measured_data" ADD COLUMN     "ie_ratio" INTEGER;

-- AlterTable
ALTER TABLE "vent_settings" ADD COLUMN     "fio2" TEXT,
ADD COLUMN     "h20_temp" TEXT,
ADD COLUMN     "hob" TEXT,
ADD COLUMN     "i_time" TEXT,
ADD COLUMN     "i_trigger" TEXT,
ADD COLUMN     "ie_ratio" TEXT,
ADD COLUMN     "ipap" TEXT,
ADD COLUMN     "mode" "modeEnum",
ADD COLUMN     "peed" TEXT,
ADD COLUMN     "pr" TEXT,
ADD COLUMN     "ps" TEXT,
ADD COLUMN     "rise_time" TEXT,
ADD COLUMN     "vt" TEXT;

-- CreateTable
CREATE TABLE "flowsheet_status" (
    "id" TEXT NOT NULL,
    "isTolerated" BOOLEAN,
    "vent" TEXT,
    "t_hme" TEXT,
    "pmv" TEXT,
    "wotv" TEXT,
    "tcam" TEXT,
    "flowSheetId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "flowsheet_status_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "vital_signs" (
    "id" TEXT NOT NULL,
    "sp_o2" INTEGER,
    "pr" INTEGER,
    "hr" INTEGER,
    "flowSheetId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "vital_signs_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "flowsheet_status_flowSheetId_key" ON "flowsheet_status"("flowSheetId");

-- CreateIndex
CREATE UNIQUE INDEX "vital_signs_flowSheetId_key" ON "vital_signs"("flowSheetId");

-- AddForeignKey
ALTER TABLE "flowsheet_status" ADD CONSTRAINT "flowsheet_status_flowSheetId_fkey" FOREIGN KEY ("flowSheetId") REFERENCES "flow_sheets"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "vital_signs" ADD CONSTRAINT "vital_signs_flowSheetId_fkey" FOREIGN KEY ("flowSheetId") REFERENCES "flow_sheets"("id") ON DELETE CASCADE ON UPDATE CASCADE;
