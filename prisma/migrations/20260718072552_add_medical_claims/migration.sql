/*
  Warnings:

  - You are about to drop the column `medicalConditions` on the `ClientInquiry` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "ClientInquiry" DROP COLUMN "medicalConditions",
ADD COLUMN     "medicalClaims" TEXT;
