import { WorkOrderServiceModule } from './app/workorder-service.module';
import { bootstrapMicroservice } from '@my-product-app/backend-shared';
import { protoPaths, protoPackages } from '@my-product-app/backend-proto';

async function startWorkOrderService() {
  console.log('Starting WorkOrder Service (gRPC)');
  await bootstrapMicroservice(WorkOrderServiceModule, {
    hostEnv: 'WORKORDER_SERVICE_HOST',
    portEnv: 'WORKORDER_SERVICE_PORT',
    fallbackPort: 3006,
    microservicePortEnv: 'WORKORDER_SERVICE_MS_PORT',
    fallbackMicroservicePort: 4006,
    serviceName: 'Workorder Service',
    grpc: {
      package: protoPackages.workorder,
      protoPath: protoPaths.workorder,
    },
  });
}

startWorkOrderService();
