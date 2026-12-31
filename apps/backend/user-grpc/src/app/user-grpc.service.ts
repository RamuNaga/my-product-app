import { Injectable } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';
import { status } from '@grpc/grpc-js';

import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import {
  CreateUserRequest,
  CreateUserResponse,
  GetUserByIdRequest,
  GetUserByIdResponse,
  LoginRequest,
  LoginResponse,
  FindAllUsersRequest,
  FindAllUsersResponse,
  SupplySiteAccessRole,
  CheckSupplySiteAccessRequest,
  CheckSupplySiteAccessResponse,
} from '@my-product-app/backend-proto/generated';

import {
  UserPrismaService,
  User,
  SupplySiteRole,
} from '@my-product-app/user-prisma';

import {
  mapProtoUserRoleToPrisma,
  mapPrismaUserRoleToProto,
} from './prisma-proto/user-role.mapper';

const supplySiteRoles: Partial<Record<SupplySiteAccessRole, SupplySiteRole>> = {
  [SupplySiteAccessRole.PROCUREMENT]: 'PROCUREMENT',
  [SupplySiteAccessRole.TECHNICAL_APPROVER]: 'TECHNICAL_APPROVER',
  [SupplySiteAccessRole.SUPPLY_SITE_VIEWER]: 'VIEWER',
};
@Injectable()
export class UserGrpcService {
  constructor(
    private readonly prisma: UserPrismaService,
    private readonly jwtService: JwtService,
  ) {}

  // The caller resolves userId from the authenticated identity.
  async hasSupplySiteAccess(
    userId: number,
    companyId: number,
    siteId: number,
    requiredRole: SupplySiteRole,
  ): Promise<boolean> {
    const grant = await this.prisma.client.supplySiteAccessGrant.findFirst({
      where: {
        siteId,
        role: requiredRole,
        revokedAt: null,
        membership: { userId, companyId, revokedAt: null },
      },
      select: { membershipId: true },
    });

    return grant !== null;
  }

  async checkSupplySiteAccess(
    request: CheckSupplySiteAccessRequest,
    authorization: unknown,
  ): Promise<CheckSupplySiteAccessResponse> {
    const token =
      typeof authorization === 'string'
        ? /^Bearer ([^\s]+)$/i.exec(authorization)?.[1]
        : undefined;
    if (!token) {
      throw new RpcException({
        code: status.UNAUTHENTICATED,
        message: 'Bearer token required',
      });
    }

    let userId: number;
    try {
      const payload = await this.jwtService.verifyAsync<{ sub: number }>(token);
      userId = payload.sub;
      if (!Number.isSafeInteger(userId) || userId <= 0) {
        throw new Error('Invalid user identity');
      }
    } catch {
      throw new RpcException({
        code: status.UNAUTHENTICATED,
        message: 'Invalid access token',
      });
    }

    const role = supplySiteRoles[request.requiredRole];
    if (!role || request.companyId <= 0 || request.siteId <= 0) {
      throw new RpcException({
        code: status.INVALID_ARGUMENT,
        message: 'Company, site and Supply Management role are required',
      });
    }

    return {
      allowed: await this.hasSupplySiteAccess(
        userId,
        request.companyId,
        request.siteId,
        role,
      ),
    };
  }

  async createUser(dto: CreateUserRequest): Promise<CreateUserResponse> {
    const { email, password, username, role, companyId } = dto;

    const existingUser = await this.prisma.client.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      throw new RpcException({
        code: status.ALREADY_EXISTS,
        message: 'Email already in use',
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await this.prisma.client.user.create({
      data: {
        email,
        username,
        password: hashedPassword,
        role: mapProtoUserRoleToPrisma(role),
        companyId,
      },
    });

    return this.mapPrismaUserToProto(user);
  }

  async login(dto: LoginRequest): Promise<LoginResponse> {
    const user = await this.prisma.client.user.findUnique({
      where: {
        email: dto.email,
      },
    });

    if (!user) {
      throw new RpcException({
        code: status.UNAUTHENTICATED,
        message: 'Invalid email or password',
      });
    }

    const validPassword = await bcrypt.compare(dto.password, user.password);

    if (!validPassword) {
      throw new RpcException({
        code: status.UNAUTHENTICATED,
        message: 'Invalid email or password',
      });
    }

    const accessToken = this.jwtService.sign({
      sub: user.id,
      email: user.email,
      role: user.role,
      companyId: user.companyId,
    });

    return {
      id: user.id,
      username: user.username,
      email: user.email,
      role: mapPrismaUserRoleToProto(user.role),
      companyId: user.companyId ?? 0,
      accessToken,
      createdAt: user.createdAt.toISOString(),
      updatedAt: user.updatedAt.toISOString(),
    };
  }

  async getUserById(dto: GetUserByIdRequest): Promise<GetUserByIdResponse> {
    const user = await this.prisma.client.user.findUnique({
      where: {
        id: dto.id,
      },
    });

    if (!user) {
      throw new RpcException({
        code: status.NOT_FOUND,
        message: 'User not found',
      });
    }

    return this.mapPrismaUserToProto(user);
  }

  async findAllUsers(_: FindAllUsersRequest): Promise<FindAllUsersResponse> {
    const users = await this.prisma.client.user.findMany();

    return {
      users: users.map((user) => this.mapPrismaUserToProto(user)),
    };
  }

  private mapPrismaUserToProto(user: User): CreateUserResponse {
    return {
      id: user.id,
      username: user.username,
      email: user.email,
      role: mapPrismaUserRoleToProto(user.role),
      companyId: user.companyId ?? 0,
      createdAt: user.createdAt.toISOString(),
      updatedAt: user.updatedAt.toISOString(),
    };
  }
}
