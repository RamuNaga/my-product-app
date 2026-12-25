import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { INestApplication, Type } from '@nestjs/common';
import { AppLoggerService, LoggingInterceptor } from '@my-product-app/logger';
import { GrpcCorrelationInterceptor } from '../correlation';

interface GrpcOptions {
  package: string;
  protoPath: string;
  url?: string;
}

interface BootstrapOptions {
  hostEnv: string;
  portEnv: string;
  fallbackPort: number;
  serviceName: string;

  microservicePortEnv?: string;
  fallbackMicroservicePort?: number;

  grpc?: GrpcOptions;
}

// =========================================================
// Application Logger
// =========================================================

function tryGetLogger(app: INestApplication): AppLoggerService | undefined {
  try {
    return app.get(AppLoggerService);
  } catch {
    console.warn('AppLoggerService not available');

    return undefined;
  }
}

// =========================================================
// Port Configuration and Validation
// =========================================================

function readPort(envKey: string, fallback: number, required = false): number {
  const raw = process.env[envKey]?.trim();

  if (!raw && required) {
    throw new Error(`Missing required port configuration: ${envKey}`);
  }

  const port = raw ? Number(raw) : fallback;

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(`Invalid port configuration: ${envKey}`);
  }

  return port;
}

// =========================================================
// Microservice Environment Variable
// =========================================================

function getMicroservicePortEnv(options: BootstrapOptions): string {
  // Prefer the explicitly configured environment variable.
  if (options.microservicePortEnv) {
    return options.microservicePortEnv;
  }

  // BFF uses a different naming convention.
  if (options.portEnv === 'BFF_PORT') {
    return 'BFF_SERVICE_MS_PORT';
  }

  // Example:
  // USER_SERVICE_PORT -> USER_SERVICE_MS_PORT
  if (options.portEnv !== 'PORT' && options.portEnv.endsWith('_PORT')) {
    return options.portEnv.replace(/_PORT$/, '_MS_PORT');
  }

  // Backward compatibility for existing bootstrap callers.
  return `${options.serviceName.toUpperCase().replace(/\s+/g, '_')}_MS_PORT`;
}

// =========================================================
// Frontend Origin
// =========================================================

function getFrontendOrigin(): string {
  const value = process.env['FRONTEND_URL']?.trim();

  if (!value) {
    throw new Error('FRONTEND_URL is not configured');
  }

  const url = new URL(value);

  if (url.protocol !== 'http:' && url.protocol !== 'https:') {
    throw new Error('FRONTEND_URL must use HTTP or HTTPS');
  }

  return url.origin;
}

// =========================================================
// Shared Microservice Bootstrap
// =========================================================

export async function bootstrapMicroservice(
  AppModule: Type<unknown>,
  options: BootstrapOptions,
): Promise<INestApplication> {
  try {
    const app = await NestFactory.create<NestExpressApplication>(AppModule);

    // =====================================================
    // Runtime Environment
    // =====================================================

    const isDocker = process.env['RUN_ENV'] === 'docker';

    const isProductionDocker =
      isDocker && process.env['NODE_ENV'] === 'production';

    // =====================================================
    // HTTP Host and Port
    // =====================================================

    const host =
      process.env[options.hostEnv]?.trim() ||
      (isDocker ? '0.0.0.0' : '127.0.0.1');

    const port = readPort(
      options.portEnv,
      options.fallbackPort,
      isProductionDocker,
    );

    // =====================================================
    // Microservice Port
    // =====================================================

    const microservicePortEnv = getMicroservicePortEnv(options);

    const microservicePort = readPort(
      microservicePortEnv,
      options.fallbackMicroservicePort ?? port + 1000,
      isProductionDocker,
    );

    // =====================================================
    // CORS Configuration
    // =====================================================

    app.enableCors({
      origin: getFrontendOrigin(),

      methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',

      credentials: true,
    });

    // =====================================================
    // HTTP Body Parser
    // =====================================================

    app.useBodyParser('json', {
      limit: '10mb',
    });

    app.useBodyParser('urlencoded', {
      extended: true,
      limit: '10mb',
    });

    // =====================================================
    // Static Uploads
    // =====================================================

    app.useStaticAssets(join(process.cwd(), 'uploads'), {
      prefix: '/uploads',
    });

    // =====================================================
    // Logging and Correlation Interceptors
    // =====================================================

    const logger = tryGetLogger(app);

    const correlationInterceptor = app.get(GrpcCorrelationInterceptor);

    if (logger) {
      app.useLogger(logger);

      app.useGlobalInterceptors(
        correlationInterceptor,
        new LoggingInterceptor(logger),
      );
    } else {
      app.useGlobalInterceptors(correlationInterceptor);
    }

    // =====================================================
    // Application Shutdown Hooks
    // =====================================================

    app.enableShutdownHooks();

    // =====================================================
    // gRPC Microservice
    // =====================================================

    if (options.grpc) {
      const grpcUrl = options.grpc.url?.trim() || `${host}:${microservicePort}`;

      app.connectMicroservice<MicroserviceOptions>(
        {
          transport: Transport.GRPC,

          options: {
            package: options.grpc.package,
            protoPath: options.grpc.protoPath,
            url: grpcUrl,
          },
        },
        {
          inheritAppConfig: true,
        },
      );

      console.log(`${options.serviceName} gRPC binding: ${grpcUrl}`);
    }

    // =====================================================
    // TCP Microservice
    // =====================================================
    else {
      app.connectMicroservice<MicroserviceOptions>(
        {
          transport: Transport.TCP,

          options: {
            host,
            port: microservicePort,
          },
        },
        {
          inheritAppConfig: true,
        },
      );

      console.log(
        `${options.serviceName} TCP binding: ` + `${host}:${microservicePort}`,
      );
    }

    // =====================================================
    // Start Microservices
    // =====================================================

    await app.startAllMicroservices();

    // =====================================================
    // Start HTTP Server
    // =====================================================

    await app.listen(port, host);

    console.log(
      `${options.serviceName} HTTP listening on ` + `http://${host}:${port}`,
    );

    console.log(`Microservice port configuration: ${microservicePortEnv}`);

    return app;
  } catch (error) {
    console.error(`Error during ${options.serviceName} bootstrap:`, error);

    throw error;
  }
}
