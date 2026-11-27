import { Module } from '@nestjs/common';

import { SharedModule } from '@my-product-app/backend-shared';
import { WorkOrderPrismaModule } from '@my-product-app/workorder-prisma';

@Module({
  imports: [SharedModule, WorkOrderPrismaModule],
  providers: [],
})
export class WorkorderModule {}
