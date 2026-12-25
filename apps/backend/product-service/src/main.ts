import { ProductServiceModule } from './app/product-service.module';
import { bootstrapMicroservice } from '@my-product-app/backend-shared';
import { protoPaths, protoPackages } from '@my-product-app/backend-proto';

async function startProductService() {
  console.log('Starting Product Service (gRPC)');
  console.log('Using proto file:', protoPaths.product);
  console.log('Using proto package:', protoPackages.product);
  await bootstrapMicroservice(ProductServiceModule, {
    hostEnv: 'PRODUCT_SERVICE_HOST',
    portEnv: 'PRODUCT_SERVICE_PORT',
    fallbackPort: 3001,
    microservicePortEnv: 'PRODUCT_SERVICE_MS_PORT',
    fallbackMicroservicePort: 4001,
    serviceName: 'Product Service',
    grpc: {
      package: protoPackages.product,
      protoPath: protoPaths.product,
    },
  });
}

startProductService();
