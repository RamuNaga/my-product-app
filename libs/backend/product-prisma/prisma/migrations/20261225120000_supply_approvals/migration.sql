-- CreateEnum
CREATE TYPE "SupplyApprovalStatus" AS ENUM ('DRAFT', 'SUBMITTED', 'APPROVED', 'REJECTED', 'SUSPENDED', 'EXPIRED');

-- CreateEnum
CREATE TYPE "SupplyEvidenceStatus" AS ENUM ('PENDING', 'VERIFIED', 'REJECTED');

-- CreateTable
CREATE TABLE "ItemSpecificationRevision" (
    "id" SERIAL NOT NULL,
    "companyId" INTEGER NOT NULL,
    "itemId" INTEGER NOT NULL,
    "revision" INTEGER NOT NULL,
    "notes" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ItemSpecificationRevision_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SupplierSiteApproval" (
    "id" SERIAL NOT NULL,
    "companyId" INTEGER NOT NULL,
    "manufacturingSiteId" INTEGER NOT NULL,
    "supplierSiteId" INTEGER NOT NULL,
    "status" "SupplyApprovalStatus" NOT NULL DEFAULT 'DRAFT',
    "validFrom" TIMESTAMP(3),
    "validUntil" TIMESTAMP(3),
    "submittedById" INTEGER,
    "submittedAt" TIMESTAMP(3),
    "decidedById" INTEGER,
    "decidedAt" TIMESTAMP(3),
    "decisionReason" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SupplierSiteApproval_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ItemSupplyApproval" (
    "id" SERIAL NOT NULL,
    "companyId" INTEGER NOT NULL,
    "manufacturingSiteId" INTEGER NOT NULL,
    "supplierSiteId" INTEGER NOT NULL,
    "supplierSiteApprovalId" INTEGER NOT NULL,
    "itemSpecificationRevisionId" INTEGER NOT NULL,
    "customerCompanyId" INTEGER,
    "status" "SupplyApprovalStatus" NOT NULL DEFAULT 'DRAFT',
    "validFrom" TIMESTAMP(3),
    "validUntil" TIMESTAMP(3),
    "submittedById" INTEGER,
    "submittedAt" TIMESTAMP(3),
    "decidedById" INTEGER,
    "decidedAt" TIMESTAMP(3),
    "decisionReason" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ItemSupplyApproval_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SupplyEvidenceVersion" (
    "id" SERIAL NOT NULL,
    "companyId" INTEGER NOT NULL,
    "supplierSiteId" INTEGER NOT NULL,
    "documentKey" TEXT NOT NULL,
    "version" INTEGER NOT NULL,
    "evidenceType" TEXT NOT NULL,
    "reference" TEXT,
    "storageKey" TEXT NOT NULL,
    "validFrom" TIMESTAMP(3),
    "validUntil" TIMESTAMP(3),
    "status" "SupplyEvidenceStatus" NOT NULL DEFAULT 'PENDING',
    "verifiedById" INTEGER,
    "verifiedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SupplyEvidenceVersion_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SupplierSiteEvidenceRequirement" (
    "id" SERIAL NOT NULL,
    "companyId" INTEGER NOT NULL,
    "manufacturingSiteId" INTEGER NOT NULL,
    "supplierSiteId" INTEGER NOT NULL,
    "approvalId" INTEGER NOT NULL,
    "evidenceType" TEXT NOT NULL,
    "evidenceVersionId" INTEGER,

    CONSTRAINT "SupplierSiteEvidenceRequirement_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ItemSupplyEvidenceRequirement" (
    "id" SERIAL NOT NULL,
    "companyId" INTEGER NOT NULL,
    "supplierSiteId" INTEGER NOT NULL,
    "approvalId" INTEGER NOT NULL,
    "evidenceType" TEXT NOT NULL,
    "evidenceVersionId" INTEGER,

    CONSTRAINT "ItemSupplyEvidenceRequirement_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ItemSpecificationRevision_companyId_itemId_revision_key" ON "ItemSpecificationRevision"("companyId", "itemId", "revision");

-- CreateIndex
CREATE UNIQUE INDEX "ItemSpecificationRevision_companyId_id_key" ON "ItemSpecificationRevision"("companyId", "id");

-- CreateIndex
CREATE INDEX "SupplierSiteApproval_companyId_manufacturingSiteId_supplier_idx" ON "SupplierSiteApproval"("companyId", "manufacturingSiteId", "supplierSiteId", "status");

-- CreateIndex
CREATE UNIQUE INDEX "SupplierSiteApproval_companyId_manufacturingSiteId_supplier_key" ON "SupplierSiteApproval"("companyId", "manufacturingSiteId", "supplierSiteId", "id");

-- CreateIndex
CREATE INDEX "ItemSupplyApproval_companyId_manufacturingSiteId_itemSpecif_idx" ON "ItemSupplyApproval"("companyId", "manufacturingSiteId", "itemSpecificationRevisionId", "customerCompanyId", "status");

-- CreateIndex
CREATE INDEX "ItemSupplyApproval_companyId_manufacturingSiteId_supplierSi_idx" ON "ItemSupplyApproval"("companyId", "manufacturingSiteId", "supplierSiteId", "supplierSiteApprovalId");

-- CreateIndex
CREATE UNIQUE INDEX "ItemSupplyApproval_companyId_supplierSiteId_id_key" ON "ItemSupplyApproval"("companyId", "supplierSiteId", "id");

-- CreateIndex
CREATE UNIQUE INDEX "SupplyEvidenceVersion_companyId_supplierSiteId_documentKey__key" ON "SupplyEvidenceVersion"("companyId", "supplierSiteId", "documentKey", "version");

-- CreateIndex
CREATE UNIQUE INDEX "SupplyEvidenceVersion_companyId_supplierSiteId_id_key" ON "SupplyEvidenceVersion"("companyId", "supplierSiteId", "id");

-- CreateIndex
CREATE INDEX "SupplierSiteEvidenceRequirement_companyId_supplierSiteId_ev_idx" ON "SupplierSiteEvidenceRequirement"("companyId", "supplierSiteId", "evidenceVersionId");

-- CreateIndex
CREATE UNIQUE INDEX "SupplierSiteEvidenceRequirement_companyId_manufacturingSite_key" ON "SupplierSiteEvidenceRequirement"("companyId", "manufacturingSiteId", "supplierSiteId", "approvalId", "evidenceType");

-- CreateIndex
CREATE INDEX "ItemSupplyEvidenceRequirement_companyId_supplierSiteId_evid_idx" ON "ItemSupplyEvidenceRequirement"("companyId", "supplierSiteId", "evidenceVersionId");

-- CreateIndex
CREATE UNIQUE INDEX "ItemSupplyEvidenceRequirement_companyId_supplierSiteId_appr_key" ON "ItemSupplyEvidenceRequirement"("companyId", "supplierSiteId", "approvalId", "evidenceType");

-- AddForeignKey
ALTER TABLE "ItemSpecificationRevision" ADD CONSTRAINT "ItemSpecificationRevision_itemId_fkey" FOREIGN KEY ("itemId") REFERENCES "Item"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ItemSupplyApproval" ADD CONSTRAINT "ItemSupplyApproval_companyId_manufacturingSiteId_supplierS_fkey" FOREIGN KEY ("companyId", "manufacturingSiteId", "supplierSiteId", "supplierSiteApprovalId") REFERENCES "SupplierSiteApproval"("companyId", "manufacturingSiteId", "supplierSiteId", "id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ItemSupplyApproval" ADD CONSTRAINT "ItemSupplyApproval_companyId_itemSpecificationRevisionId_fkey" FOREIGN KEY ("companyId", "itemSpecificationRevisionId") REFERENCES "ItemSpecificationRevision"("companyId", "id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SupplierSiteEvidenceRequirement" ADD CONSTRAINT "SupplierSiteEvidenceRequirement_companyId_manufacturingSit_fkey" FOREIGN KEY ("companyId", "manufacturingSiteId", "supplierSiteId", "approvalId") REFERENCES "SupplierSiteApproval"("companyId", "manufacturingSiteId", "supplierSiteId", "id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SupplierSiteEvidenceRequirement" ADD CONSTRAINT "SupplierSiteEvidenceRequirement_companyId_supplierSiteId_e_fkey" FOREIGN KEY ("companyId", "supplierSiteId", "evidenceVersionId") REFERENCES "SupplyEvidenceVersion"("companyId", "supplierSiteId", "id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ItemSupplyEvidenceRequirement" ADD CONSTRAINT "ItemSupplyEvidenceRequirement_companyId_supplierSiteId_app_fkey" FOREIGN KEY ("companyId", "supplierSiteId", "approvalId") REFERENCES "ItemSupplyApproval"("companyId", "supplierSiteId", "id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ItemSupplyEvidenceRequirement" ADD CONSTRAINT "ItemSupplyEvidenceRequirement_companyId_supplierSiteId_evi_fkey" FOREIGN KEY ("companyId", "supplierSiteId", "evidenceVersionId") REFERENCES "SupplyEvidenceVersion"("companyId", "supplierSiteId", "id") ON DELETE RESTRICT ON UPDATE CASCADE;
