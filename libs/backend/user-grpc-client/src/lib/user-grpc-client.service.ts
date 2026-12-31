import { Injectable, Inject, OnModuleInit } from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { Observable } from 'rxjs';

import {
  UserServiceClient,
  CreateUserRequest,
  CreateUserResponse,
  GetUserByIdRequest,
  GetUserByIdResponse,
  LoginRequest,
  LoginResponse,
  FindAllUsersRequest,
  FindAllUsersResponse,
  USER_SERVICE_NAME,
  CheckSupplySiteAccessRequest,
  CheckSupplySiteAccessResponse,
} from '@my-product-app/backend-proto/generated';
import { GrpcCorrelationMetadataService } from '@my-product-app/backend-shared';

@Injectable()
export class UserGrpcClientService implements OnModuleInit {
  private userService!: UserServiceClient;

  constructor(
    @Inject('USER_SERVICE')
    private readonly client: ClientGrpc,
    private readonly grpcMetadata: GrpcCorrelationMetadataService,
  ) {}

  onModuleInit(): void {
    this.userService =
      this.client.getService<UserServiceClient>(USER_SERVICE_NAME);
  }
  checkSupplySiteAccess(
    request: CheckSupplySiteAccessRequest,
    authorization: string,
  ): Observable<CheckSupplySiteAccessResponse> {
    const metadata = this.grpcMetadata.create();
    metadata.set('authorization', authorization);
    return this.userService.checkSupplySiteAccess(request, metadata);
  }
  createUser(request: CreateUserRequest): Observable<CreateUserResponse> {
    return this.userService.createUser(request, this.grpcMetadata.create());
  }

  login(request: LoginRequest): Observable<LoginResponse> {
    return this.userService.login(request, this.grpcMetadata.create());
  }

  getUserById(request: GetUserByIdRequest): Observable<GetUserByIdResponse> {
    return this.userService.getUserById(request, this.grpcMetadata.create());
  }

  findAllUsers(request: FindAllUsersRequest): Observable<FindAllUsersResponse> {
    return this.userService.findAllUsers(request, this.grpcMetadata.create());
  }
}
