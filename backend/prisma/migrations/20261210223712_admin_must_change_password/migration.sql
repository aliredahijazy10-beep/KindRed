/*
  Warnings:

  - You are about to drop the column `work_email` on the `admins` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "admins_work_email_key";

-- AlterTable
ALTER TABLE "admins" DROP COLUMN "work_email",
ADD COLUMN     "must_change_password" BOOLEAN NOT NULL DEFAULT true;
