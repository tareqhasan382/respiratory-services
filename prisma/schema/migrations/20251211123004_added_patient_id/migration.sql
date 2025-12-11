-- AlterTable
ALTER TABLE "flowsheet_status" ADD COLUMN     "patientId" TEXT;

-- AlterTable
ALTER TABLE "vital_signs" ADD COLUMN     "patientId" TEXT;

-- AddForeignKey
ALTER TABLE "flowsheet_status" ADD CONSTRAINT "flowsheet_status_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "patients"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "vital_signs" ADD CONSTRAINT "vital_signs_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "patients"("id") ON DELETE CASCADE ON UPDATE CASCADE;
