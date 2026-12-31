// libs/backend/proto/src/lib/generated/index.ts

// User service
export {
  UserServiceClient,
  CheckSupplySiteAccessRequest,
  CheckSupplySiteAccessResponse,
  SupplySiteAccessRole,
  CreateUserRequest,
  CreateUserResponse,
  GetUserByIdResponse,
  LoginResponse,
  LoginRequest,
  UserRole as ProtoUserRole,
  FindAllUsersResponse,
  GetUserByIdRequest,
  FindAllUsersRequest,
  USER_SERVICE_NAME,
} from './user';

// Company service
export {
  CompanyServiceClient,
  CreateCompanyRequest,
  CompanyResponse,
  SearchCompanyByNameRequest,
  SearchCompanyByNameResponse,
  CompanyType as ProtoCompanyType,
  COMPANY_SERVICE_NAME,
} from './company';

// Company Location service
export {
  CompanyLocationServiceClient,
  CreateCompanyLocationRequest,
  CompanyLocationResponse,
  GetAllCompanyLocationsRequest,
  GetAllCompanyLocationsResponse,
  COMPANY_LOCATION_SERVICE_NAME,
} from './company-location';

// Product service
export {
  ProductServiceClient,
  CreateProductRequest,
  ProductResponse,
  Item as ProtoItem, // Add this line
  PRODUCT_SERVICE_NAME,
  EmptyRequest,
  ProductListResponse,
  ItemServiceClient,
  CreateItemRequest,
  GetItemByIdRequest,
  ItemResponse,
  ItemListResponse,
  CreateItemsRequest,
  CreateItemsResponse,
  UpdateItemRequest,
  ChangeItemActiveStatusRequest,
  ITEM_SERVICE_NAME,
  ItemKind as ProtoItemKind,
  SupplyType as ProtoSupplyType,
  ProcessType as ProtoProcessType,
  UnitOfMeasure as ProtoUnitOfMeasure,
} from './product';

// Wrappers (keep them all, no duplication issues here)
export * from './google/protobuf/wrappers';

// Workorder service
export {
  WorkOrderServiceClient,
  WORK_ORDER_SERVICE_NAME,
  CreateWorkOrderRequest,
  WorkOrderResponse,
  GetWorkOrdersRequest,
  GetWorkOrdersResponse,
  UpdateWorkOrderRequest,
  ApproveWorkOrderRequest,
  ApproveWorkOrderResponse,
  WorkOrderStatus as ProtoWorkOrderStatus,
  Priority as ProtoPriority,
  WorkOrder as ProtoWorkOrder,
} from './workorder';
