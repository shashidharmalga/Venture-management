-- CreateEnum
CREATE TYPE "PaymentType" AS ENUM ('MEMBERSHIP', 'SURVEY');

-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('ADMIN', 'STAFF');

-- CreateTable
CREATE TABLE "plots" (
    "id" TEXT NOT NULL,
    "serial_number" TEXT NOT NULL,
    "plot_number" TEXT NOT NULL,
    "plot_area" TEXT,
    "survey_number" TEXT,
    "venture" TEXT,
    "plot_status" TEXT,
    "lrs_status" TEXT,
    "fencing_status" TEXT,
    "digital_survey" TEXT,
    "description" TEXT,
    "remarks" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "plots_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "plot_images" (
    "id" TEXT NOT NULL,
    "plot_id" TEXT NOT NULL,
    "file_name" TEXT NOT NULL,
    "mime_type" TEXT NOT NULL,
    "data" BYTEA NOT NULL,
    "file_size" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "plot_images_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "owners" (
    "id" TEXT NOT NULL,
    "plot_id" TEXT NOT NULL,
    "owner_name" TEXT NOT NULL,
    "owner_mobile" TEXT,
    "resident_of" TEXT,
    "represented_by" TEXT,
    "representative_mobile" TEXT,
    "relation_with_owner" TEXT,

    CONSTRAINT "owners_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sale_info" (
    "id" TEXT NOT NULL,
    "plot_id" TEXT NOT NULL,
    "sale_deed_number" TEXT,
    "sale_deed_date" TIMESTAMP(3),
    "registration_office" TEXT,
    "registered_at_sro" TEXT,
    "sale_count" INTEGER DEFAULT 1,

    CONSTRAINT "sale_info_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "payments" (
    "id" TEXT NOT NULL,
    "plot_id" TEXT NOT NULL,
    "payment_type" "PaymentType" NOT NULL,
    "payer_name" TEXT,
    "reference_number" TEXT,
    "amount" DECIMAL(10,2),
    "bank" TEXT,
    "receipt_date" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "payments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "username" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password_hash" TEXT NOT NULL,
    "role" "UserRole" NOT NULL DEFAULT 'STAFF',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "audit_logs" (
    "id" TEXT NOT NULL,
    "user_id" TEXT,
    "action" TEXT NOT NULL,
    "table_name" TEXT NOT NULL,
    "record_id" TEXT NOT NULL,
    "details" JSONB,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "audit_logs_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "plots_serial_number_key" ON "plots"("serial_number");

-- CreateIndex
CREATE INDEX "plots_plot_number_idx" ON "plots"("plot_number");

-- CreateIndex
CREATE INDEX "plots_survey_number_idx" ON "plots"("survey_number");

-- CreateIndex
CREATE INDEX "plots_venture_idx" ON "plots"("venture");

-- CreateIndex
CREATE INDEX "plots_plot_status_idx" ON "plots"("plot_status");

-- CreateIndex
CREATE INDEX "plot_images_plot_id_idx" ON "plot_images"("plot_id");

-- CreateIndex
CREATE UNIQUE INDEX "owners_plot_id_key" ON "owners"("plot_id");

-- CreateIndex
CREATE INDEX "owners_owner_name_idx" ON "owners"("owner_name");

-- CreateIndex
CREATE INDEX "owners_owner_mobile_idx" ON "owners"("owner_mobile");

-- CreateIndex
CREATE UNIQUE INDEX "sale_info_plot_id_key" ON "sale_info"("plot_id");

-- CreateIndex
CREATE UNIQUE INDEX "users_username_key" ON "users"("username");

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- AddForeignKey
ALTER TABLE "plot_images" ADD CONSTRAINT "plot_images_plot_id_fkey" FOREIGN KEY ("plot_id") REFERENCES "plots"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "owners" ADD CONSTRAINT "owners_plot_id_fkey" FOREIGN KEY ("plot_id") REFERENCES "plots"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sale_info" ADD CONSTRAINT "sale_info_plot_id_fkey" FOREIGN KEY ("plot_id") REFERENCES "plots"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "payments" ADD CONSTRAINT "payments_plot_id_fkey" FOREIGN KEY ("plot_id") REFERENCES "plots"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "audit_logs" ADD CONSTRAINT "audit_logs_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "audit_logs" ADD CONSTRAINT "audit_logs_record_id_fkey" FOREIGN KEY ("record_id") REFERENCES "plots"("id") ON DELETE CASCADE ON UPDATE CASCADE;
