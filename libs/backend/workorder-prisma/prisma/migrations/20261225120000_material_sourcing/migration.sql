-- AlterTable
ALTER TABLE "WorkOrder" ADD COLUMN     "customerCompanyId" INTEGER,
ADD COLUMN     "customerDeliveryLocationId" INTEGER,
ADD COLUMN     "manufacturingSiteId" INTEGER;

-- CreateTable
CREATE TABLE "WorkOrderMaterialSourcingLine" (
    "id" SERIAL NOT NULL,
    "workOrderId" INTEGER NOT NULL,
    "lineNumber" INTEGER NOT NULL,
    "itemId" INTEGER NOT NULL,
    "itemSpecificationRevisionId" INTEGER NOT NULL,
    "selectedSupplierSiteId" INTEGER,
    "itemSupplyApprovalId" INTEGER,
    "selectedById" INTEGER,
    "selectedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "WorkOrderMaterialSourcingLine_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "WorkOrderMaterialSourcingLine_workOrderId_lineNumber_key" ON "WorkOrderMaterialSourcingLine"("workOrderId", "lineNumber");

-- AddForeignKey
ALTER TABLE "WorkOrderMaterialSourcingLine" ADD CONSTRAINT "WorkOrderMaterialSourcingLine_workOrderId_fkey" FOREIGN KEY ("workOrderId") REFERENCES "WorkOrder"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
