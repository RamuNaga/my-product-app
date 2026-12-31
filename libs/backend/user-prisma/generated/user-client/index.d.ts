
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model Vendor
 * 
 */
export type Vendor = $Result.DefaultSelection<Prisma.$VendorPayload>
/**
 * Model CompanyMembership
 * 
 */
export type CompanyMembership = $Result.DefaultSelection<Prisma.$CompanyMembershipPayload>
/**
 * Model SupplySiteAccessGrant
 * 
 */
export type SupplySiteAccessGrant = $Result.DefaultSelection<Prisma.$SupplySiteAccessGrantPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const UserRole: {
  ADMIN: 'ADMIN',
  MANAGER: 'MANAGER',
  OPERATOR: 'OPERATOR',
  STAFF: 'STAFF',
  VIEWER: 'VIEWER'
};

export type UserRole = (typeof UserRole)[keyof typeof UserRole]


export const SupplySiteRole: {
  PROCUREMENT: 'PROCUREMENT',
  TECHNICAL_APPROVER: 'TECHNICAL_APPROVER',
  VIEWER: 'VIEWER'
};

export type SupplySiteRole = (typeof SupplySiteRole)[keyof typeof SupplySiteRole]

}

export type UserRole = $Enums.UserRole

export const UserRole: typeof $Enums.UserRole

export type SupplySiteRole = $Enums.SupplySiteRole

export const SupplySiteRole: typeof $Enums.SupplySiteRole

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.vendor`: Exposes CRUD operations for the **Vendor** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Vendors
    * const vendors = await prisma.vendor.findMany()
    * ```
    */
  get vendor(): Prisma.VendorDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.companyMembership`: Exposes CRUD operations for the **CompanyMembership** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CompanyMemberships
    * const companyMemberships = await prisma.companyMembership.findMany()
    * ```
    */
  get companyMembership(): Prisma.CompanyMembershipDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.supplySiteAccessGrant`: Exposes CRUD operations for the **SupplySiteAccessGrant** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SupplySiteAccessGrants
    * const supplySiteAccessGrants = await prisma.supplySiteAccessGrant.findMany()
    * ```
    */
  get supplySiteAccessGrant(): Prisma.SupplySiteAccessGrantDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.8.0
   * Query Engine version: 3c6e192761c0362d496ed980de936e2f3cebcd3a
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    User: 'User',
    Vendor: 'Vendor',
    CompanyMembership: 'CompanyMembership',
    SupplySiteAccessGrant: 'SupplySiteAccessGrant'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "user" | "vendor" | "companyMembership" | "supplySiteAccessGrant"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      Vendor: {
        payload: Prisma.$VendorPayload<ExtArgs>
        fields: Prisma.VendorFieldRefs
        operations: {
          findUnique: {
            args: Prisma.VendorFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VendorPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.VendorFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VendorPayload>
          }
          findFirst: {
            args: Prisma.VendorFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VendorPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.VendorFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VendorPayload>
          }
          findMany: {
            args: Prisma.VendorFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VendorPayload>[]
          }
          create: {
            args: Prisma.VendorCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VendorPayload>
          }
          createMany: {
            args: Prisma.VendorCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.VendorCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VendorPayload>[]
          }
          delete: {
            args: Prisma.VendorDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VendorPayload>
          }
          update: {
            args: Prisma.VendorUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VendorPayload>
          }
          deleteMany: {
            args: Prisma.VendorDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.VendorUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.VendorUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VendorPayload>[]
          }
          upsert: {
            args: Prisma.VendorUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VendorPayload>
          }
          aggregate: {
            args: Prisma.VendorAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateVendor>
          }
          groupBy: {
            args: Prisma.VendorGroupByArgs<ExtArgs>
            result: $Utils.Optional<VendorGroupByOutputType>[]
          }
          count: {
            args: Prisma.VendorCountArgs<ExtArgs>
            result: $Utils.Optional<VendorCountAggregateOutputType> | number
          }
        }
      }
      CompanyMembership: {
        payload: Prisma.$CompanyMembershipPayload<ExtArgs>
        fields: Prisma.CompanyMembershipFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CompanyMembershipFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyMembershipPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CompanyMembershipFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyMembershipPayload>
          }
          findFirst: {
            args: Prisma.CompanyMembershipFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyMembershipPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CompanyMembershipFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyMembershipPayload>
          }
          findMany: {
            args: Prisma.CompanyMembershipFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyMembershipPayload>[]
          }
          create: {
            args: Prisma.CompanyMembershipCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyMembershipPayload>
          }
          createMany: {
            args: Prisma.CompanyMembershipCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CompanyMembershipCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyMembershipPayload>[]
          }
          delete: {
            args: Prisma.CompanyMembershipDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyMembershipPayload>
          }
          update: {
            args: Prisma.CompanyMembershipUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyMembershipPayload>
          }
          deleteMany: {
            args: Prisma.CompanyMembershipDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CompanyMembershipUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CompanyMembershipUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyMembershipPayload>[]
          }
          upsert: {
            args: Prisma.CompanyMembershipUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyMembershipPayload>
          }
          aggregate: {
            args: Prisma.CompanyMembershipAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCompanyMembership>
          }
          groupBy: {
            args: Prisma.CompanyMembershipGroupByArgs<ExtArgs>
            result: $Utils.Optional<CompanyMembershipGroupByOutputType>[]
          }
          count: {
            args: Prisma.CompanyMembershipCountArgs<ExtArgs>
            result: $Utils.Optional<CompanyMembershipCountAggregateOutputType> | number
          }
        }
      }
      SupplySiteAccessGrant: {
        payload: Prisma.$SupplySiteAccessGrantPayload<ExtArgs>
        fields: Prisma.SupplySiteAccessGrantFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SupplySiteAccessGrantFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupplySiteAccessGrantPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SupplySiteAccessGrantFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupplySiteAccessGrantPayload>
          }
          findFirst: {
            args: Prisma.SupplySiteAccessGrantFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupplySiteAccessGrantPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SupplySiteAccessGrantFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupplySiteAccessGrantPayload>
          }
          findMany: {
            args: Prisma.SupplySiteAccessGrantFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupplySiteAccessGrantPayload>[]
          }
          create: {
            args: Prisma.SupplySiteAccessGrantCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupplySiteAccessGrantPayload>
          }
          createMany: {
            args: Prisma.SupplySiteAccessGrantCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SupplySiteAccessGrantCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupplySiteAccessGrantPayload>[]
          }
          delete: {
            args: Prisma.SupplySiteAccessGrantDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupplySiteAccessGrantPayload>
          }
          update: {
            args: Prisma.SupplySiteAccessGrantUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupplySiteAccessGrantPayload>
          }
          deleteMany: {
            args: Prisma.SupplySiteAccessGrantDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SupplySiteAccessGrantUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SupplySiteAccessGrantUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupplySiteAccessGrantPayload>[]
          }
          upsert: {
            args: Prisma.SupplySiteAccessGrantUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupplySiteAccessGrantPayload>
          }
          aggregate: {
            args: Prisma.SupplySiteAccessGrantAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSupplySiteAccessGrant>
          }
          groupBy: {
            args: Prisma.SupplySiteAccessGrantGroupByArgs<ExtArgs>
            result: $Utils.Optional<SupplySiteAccessGrantGroupByOutputType>[]
          }
          count: {
            args: Prisma.SupplySiteAccessGrantCountArgs<ExtArgs>
            result: $Utils.Optional<SupplySiteAccessGrantCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * Prisma Accelerate URL allowing the client to connect through Accelerate instead of a direct database.
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    user?: UserOmit
    vendor?: VendorOmit
    companyMembership?: CompanyMembershipOmit
    supplySiteAccessGrant?: SupplySiteAccessGrantOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    companyMemberships: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    companyMemberships?: boolean | UserCountOutputTypeCountCompanyMembershipsArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountCompanyMembershipsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CompanyMembershipWhereInput
  }


  /**
   * Count Type CompanyMembershipCountOutputType
   */

  export type CompanyMembershipCountOutputType = {
    siteGrants: number
  }

  export type CompanyMembershipCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    siteGrants?: boolean | CompanyMembershipCountOutputTypeCountSiteGrantsArgs
  }

  // Custom InputTypes
  /**
   * CompanyMembershipCountOutputType without action
   */
  export type CompanyMembershipCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CompanyMembershipCountOutputType
     */
    select?: CompanyMembershipCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CompanyMembershipCountOutputType without action
   */
  export type CompanyMembershipCountOutputTypeCountSiteGrantsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SupplySiteAccessGrantWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserAvgAggregateOutputType = {
    id: number | null
    companyId: number | null
  }

  export type UserSumAggregateOutputType = {
    id: number | null
    companyId: number | null
  }

  export type UserMinAggregateOutputType = {
    id: number | null
    username: string | null
    email: string | null
    password: string | null
    role: $Enums.UserRole | null
    companyId: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: number | null
    username: string | null
    email: string | null
    password: string | null
    role: $Enums.UserRole | null
    companyId: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    username: number
    email: number
    password: number
    role: number
    companyId: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type UserAvgAggregateInputType = {
    id?: true
    companyId?: true
  }

  export type UserSumAggregateInputType = {
    id?: true
    companyId?: true
  }

  export type UserMinAggregateInputType = {
    id?: true
    username?: true
    email?: true
    password?: true
    role?: true
    companyId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    username?: true
    email?: true
    password?: true
    role?: true
    companyId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    username?: true
    email?: true
    password?: true
    role?: true
    companyId?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UserAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UserSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _avg?: UserAvgAggregateInputType
    _sum?: UserSumAggregateInputType
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: number
    username: string
    email: string
    password: string
    role: $Enums.UserRole
    companyId: number | null
    createdAt: Date
    updatedAt: Date
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    username?: boolean
    email?: boolean
    password?: boolean
    role?: boolean
    companyId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    companyMemberships?: boolean | User$companyMembershipsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    username?: boolean
    email?: boolean
    password?: boolean
    role?: boolean
    companyId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    username?: boolean
    email?: boolean
    password?: boolean
    role?: boolean
    companyId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    username?: boolean
    email?: boolean
    password?: boolean
    role?: boolean
    companyId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "username" | "email" | "password" | "role" | "companyId" | "createdAt" | "updatedAt", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    companyMemberships?: boolean | User$companyMembershipsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      companyMemberships: Prisma.$CompanyMembershipPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      username: string
      email: string
      password: string
      role: $Enums.UserRole
      companyId: number | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    companyMemberships<T extends User$companyMembershipsArgs<ExtArgs> = {}>(args?: Subset<T, User$companyMembershipsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CompanyMembershipPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'Int'>
    readonly username: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly password: FieldRef<"User", 'String'>
    readonly role: FieldRef<"User", 'UserRole'>
    readonly companyId: FieldRef<"User", 'Int'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
    readonly updatedAt: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.companyMemberships
   */
  export type User$companyMembershipsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CompanyMembership
     */
    select?: CompanyMembershipSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CompanyMembership
     */
    omit?: CompanyMembershipOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyMembershipInclude<ExtArgs> | null
    where?: CompanyMembershipWhereInput
    orderBy?: CompanyMembershipOrderByWithRelationInput | CompanyMembershipOrderByWithRelationInput[]
    cursor?: CompanyMembershipWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CompanyMembershipScalarFieldEnum | CompanyMembershipScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model Vendor
   */

  export type AggregateVendor = {
    _count: VendorCountAggregateOutputType | null
    _avg: VendorAvgAggregateOutputType | null
    _sum: VendorSumAggregateOutputType | null
    _min: VendorMinAggregateOutputType | null
    _max: VendorMaxAggregateOutputType | null
  }

  export type VendorAvgAggregateOutputType = {
    id: number | null
    companyId: number | null
  }

  export type VendorSumAggregateOutputType = {
    id: number | null
    companyId: number | null
  }

  export type VendorMinAggregateOutputType = {
    id: number | null
    name: string | null
    companyId: number | null
    address: string | null
    contact: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type VendorMaxAggregateOutputType = {
    id: number | null
    name: string | null
    companyId: number | null
    address: string | null
    contact: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type VendorCountAggregateOutputType = {
    id: number
    name: number
    companyId: number
    address: number
    contact: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type VendorAvgAggregateInputType = {
    id?: true
    companyId?: true
  }

  export type VendorSumAggregateInputType = {
    id?: true
    companyId?: true
  }

  export type VendorMinAggregateInputType = {
    id?: true
    name?: true
    companyId?: true
    address?: true
    contact?: true
    createdAt?: true
    updatedAt?: true
  }

  export type VendorMaxAggregateInputType = {
    id?: true
    name?: true
    companyId?: true
    address?: true
    contact?: true
    createdAt?: true
    updatedAt?: true
  }

  export type VendorCountAggregateInputType = {
    id?: true
    name?: true
    companyId?: true
    address?: true
    contact?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type VendorAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Vendor to aggregate.
     */
    where?: VendorWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Vendors to fetch.
     */
    orderBy?: VendorOrderByWithRelationInput | VendorOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: VendorWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Vendors from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Vendors.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Vendors
    **/
    _count?: true | VendorCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: VendorAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: VendorSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: VendorMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: VendorMaxAggregateInputType
  }

  export type GetVendorAggregateType<T extends VendorAggregateArgs> = {
        [P in keyof T & keyof AggregateVendor]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateVendor[P]>
      : GetScalarType<T[P], AggregateVendor[P]>
  }




  export type VendorGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VendorWhereInput
    orderBy?: VendorOrderByWithAggregationInput | VendorOrderByWithAggregationInput[]
    by: VendorScalarFieldEnum[] | VendorScalarFieldEnum
    having?: VendorScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: VendorCountAggregateInputType | true
    _avg?: VendorAvgAggregateInputType
    _sum?: VendorSumAggregateInputType
    _min?: VendorMinAggregateInputType
    _max?: VendorMaxAggregateInputType
  }

  export type VendorGroupByOutputType = {
    id: number
    name: string
    companyId: number | null
    address: string | null
    contact: string | null
    createdAt: Date
    updatedAt: Date
    _count: VendorCountAggregateOutputType | null
    _avg: VendorAvgAggregateOutputType | null
    _sum: VendorSumAggregateOutputType | null
    _min: VendorMinAggregateOutputType | null
    _max: VendorMaxAggregateOutputType | null
  }

  type GetVendorGroupByPayload<T extends VendorGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<VendorGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof VendorGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], VendorGroupByOutputType[P]>
            : GetScalarType<T[P], VendorGroupByOutputType[P]>
        }
      >
    >


  export type VendorSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    companyId?: boolean
    address?: boolean
    contact?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["vendor"]>

  export type VendorSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    companyId?: boolean
    address?: boolean
    contact?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["vendor"]>

  export type VendorSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    companyId?: boolean
    address?: boolean
    contact?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["vendor"]>

  export type VendorSelectScalar = {
    id?: boolean
    name?: boolean
    companyId?: boolean
    address?: boolean
    contact?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type VendorOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "companyId" | "address" | "contact" | "createdAt" | "updatedAt", ExtArgs["result"]["vendor"]>

  export type $VendorPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Vendor"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      companyId: number | null
      address: string | null
      contact: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["vendor"]>
    composites: {}
  }

  type VendorGetPayload<S extends boolean | null | undefined | VendorDefaultArgs> = $Result.GetResult<Prisma.$VendorPayload, S>

  type VendorCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<VendorFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: VendorCountAggregateInputType | true
    }

  export interface VendorDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Vendor'], meta: { name: 'Vendor' } }
    /**
     * Find zero or one Vendor that matches the filter.
     * @param {VendorFindUniqueArgs} args - Arguments to find a Vendor
     * @example
     * // Get one Vendor
     * const vendor = await prisma.vendor.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends VendorFindUniqueArgs>(args: SelectSubset<T, VendorFindUniqueArgs<ExtArgs>>): Prisma__VendorClient<$Result.GetResult<Prisma.$VendorPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Vendor that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {VendorFindUniqueOrThrowArgs} args - Arguments to find a Vendor
     * @example
     * // Get one Vendor
     * const vendor = await prisma.vendor.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends VendorFindUniqueOrThrowArgs>(args: SelectSubset<T, VendorFindUniqueOrThrowArgs<ExtArgs>>): Prisma__VendorClient<$Result.GetResult<Prisma.$VendorPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Vendor that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VendorFindFirstArgs} args - Arguments to find a Vendor
     * @example
     * // Get one Vendor
     * const vendor = await prisma.vendor.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends VendorFindFirstArgs>(args?: SelectSubset<T, VendorFindFirstArgs<ExtArgs>>): Prisma__VendorClient<$Result.GetResult<Prisma.$VendorPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Vendor that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VendorFindFirstOrThrowArgs} args - Arguments to find a Vendor
     * @example
     * // Get one Vendor
     * const vendor = await prisma.vendor.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends VendorFindFirstOrThrowArgs>(args?: SelectSubset<T, VendorFindFirstOrThrowArgs<ExtArgs>>): Prisma__VendorClient<$Result.GetResult<Prisma.$VendorPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Vendors that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VendorFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Vendors
     * const vendors = await prisma.vendor.findMany()
     * 
     * // Get first 10 Vendors
     * const vendors = await prisma.vendor.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const vendorWithIdOnly = await prisma.vendor.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends VendorFindManyArgs>(args?: SelectSubset<T, VendorFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VendorPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Vendor.
     * @param {VendorCreateArgs} args - Arguments to create a Vendor.
     * @example
     * // Create one Vendor
     * const Vendor = await prisma.vendor.create({
     *   data: {
     *     // ... data to create a Vendor
     *   }
     * })
     * 
     */
    create<T extends VendorCreateArgs>(args: SelectSubset<T, VendorCreateArgs<ExtArgs>>): Prisma__VendorClient<$Result.GetResult<Prisma.$VendorPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Vendors.
     * @param {VendorCreateManyArgs} args - Arguments to create many Vendors.
     * @example
     * // Create many Vendors
     * const vendor = await prisma.vendor.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends VendorCreateManyArgs>(args?: SelectSubset<T, VendorCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Vendors and returns the data saved in the database.
     * @param {VendorCreateManyAndReturnArgs} args - Arguments to create many Vendors.
     * @example
     * // Create many Vendors
     * const vendor = await prisma.vendor.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Vendors and only return the `id`
     * const vendorWithIdOnly = await prisma.vendor.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends VendorCreateManyAndReturnArgs>(args?: SelectSubset<T, VendorCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VendorPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Vendor.
     * @param {VendorDeleteArgs} args - Arguments to delete one Vendor.
     * @example
     * // Delete one Vendor
     * const Vendor = await prisma.vendor.delete({
     *   where: {
     *     // ... filter to delete one Vendor
     *   }
     * })
     * 
     */
    delete<T extends VendorDeleteArgs>(args: SelectSubset<T, VendorDeleteArgs<ExtArgs>>): Prisma__VendorClient<$Result.GetResult<Prisma.$VendorPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Vendor.
     * @param {VendorUpdateArgs} args - Arguments to update one Vendor.
     * @example
     * // Update one Vendor
     * const vendor = await prisma.vendor.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends VendorUpdateArgs>(args: SelectSubset<T, VendorUpdateArgs<ExtArgs>>): Prisma__VendorClient<$Result.GetResult<Prisma.$VendorPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Vendors.
     * @param {VendorDeleteManyArgs} args - Arguments to filter Vendors to delete.
     * @example
     * // Delete a few Vendors
     * const { count } = await prisma.vendor.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends VendorDeleteManyArgs>(args?: SelectSubset<T, VendorDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Vendors.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VendorUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Vendors
     * const vendor = await prisma.vendor.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends VendorUpdateManyArgs>(args: SelectSubset<T, VendorUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Vendors and returns the data updated in the database.
     * @param {VendorUpdateManyAndReturnArgs} args - Arguments to update many Vendors.
     * @example
     * // Update many Vendors
     * const vendor = await prisma.vendor.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Vendors and only return the `id`
     * const vendorWithIdOnly = await prisma.vendor.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends VendorUpdateManyAndReturnArgs>(args: SelectSubset<T, VendorUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VendorPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Vendor.
     * @param {VendorUpsertArgs} args - Arguments to update or create a Vendor.
     * @example
     * // Update or create a Vendor
     * const vendor = await prisma.vendor.upsert({
     *   create: {
     *     // ... data to create a Vendor
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Vendor we want to update
     *   }
     * })
     */
    upsert<T extends VendorUpsertArgs>(args: SelectSubset<T, VendorUpsertArgs<ExtArgs>>): Prisma__VendorClient<$Result.GetResult<Prisma.$VendorPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Vendors.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VendorCountArgs} args - Arguments to filter Vendors to count.
     * @example
     * // Count the number of Vendors
     * const count = await prisma.vendor.count({
     *   where: {
     *     // ... the filter for the Vendors we want to count
     *   }
     * })
    **/
    count<T extends VendorCountArgs>(
      args?: Subset<T, VendorCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], VendorCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Vendor.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VendorAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends VendorAggregateArgs>(args: Subset<T, VendorAggregateArgs>): Prisma.PrismaPromise<GetVendorAggregateType<T>>

    /**
     * Group by Vendor.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VendorGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends VendorGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: VendorGroupByArgs['orderBy'] }
        : { orderBy?: VendorGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, VendorGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVendorGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Vendor model
   */
  readonly fields: VendorFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Vendor.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__VendorClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Vendor model
   */
  interface VendorFieldRefs {
    readonly id: FieldRef<"Vendor", 'Int'>
    readonly name: FieldRef<"Vendor", 'String'>
    readonly companyId: FieldRef<"Vendor", 'Int'>
    readonly address: FieldRef<"Vendor", 'String'>
    readonly contact: FieldRef<"Vendor", 'String'>
    readonly createdAt: FieldRef<"Vendor", 'DateTime'>
    readonly updatedAt: FieldRef<"Vendor", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Vendor findUnique
   */
  export type VendorFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vendor
     */
    select?: VendorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vendor
     */
    omit?: VendorOmit<ExtArgs> | null
    /**
     * Filter, which Vendor to fetch.
     */
    where: VendorWhereUniqueInput
  }

  /**
   * Vendor findUniqueOrThrow
   */
  export type VendorFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vendor
     */
    select?: VendorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vendor
     */
    omit?: VendorOmit<ExtArgs> | null
    /**
     * Filter, which Vendor to fetch.
     */
    where: VendorWhereUniqueInput
  }

  /**
   * Vendor findFirst
   */
  export type VendorFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vendor
     */
    select?: VendorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vendor
     */
    omit?: VendorOmit<ExtArgs> | null
    /**
     * Filter, which Vendor to fetch.
     */
    where?: VendorWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Vendors to fetch.
     */
    orderBy?: VendorOrderByWithRelationInput | VendorOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Vendors.
     */
    cursor?: VendorWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Vendors from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Vendors.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Vendors.
     */
    distinct?: VendorScalarFieldEnum | VendorScalarFieldEnum[]
  }

  /**
   * Vendor findFirstOrThrow
   */
  export type VendorFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vendor
     */
    select?: VendorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vendor
     */
    omit?: VendorOmit<ExtArgs> | null
    /**
     * Filter, which Vendor to fetch.
     */
    where?: VendorWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Vendors to fetch.
     */
    orderBy?: VendorOrderByWithRelationInput | VendorOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Vendors.
     */
    cursor?: VendorWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Vendors from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Vendors.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Vendors.
     */
    distinct?: VendorScalarFieldEnum | VendorScalarFieldEnum[]
  }

  /**
   * Vendor findMany
   */
  export type VendorFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vendor
     */
    select?: VendorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vendor
     */
    omit?: VendorOmit<ExtArgs> | null
    /**
     * Filter, which Vendors to fetch.
     */
    where?: VendorWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Vendors to fetch.
     */
    orderBy?: VendorOrderByWithRelationInput | VendorOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Vendors.
     */
    cursor?: VendorWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Vendors from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Vendors.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Vendors.
     */
    distinct?: VendorScalarFieldEnum | VendorScalarFieldEnum[]
  }

  /**
   * Vendor create
   */
  export type VendorCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vendor
     */
    select?: VendorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vendor
     */
    omit?: VendorOmit<ExtArgs> | null
    /**
     * The data needed to create a Vendor.
     */
    data: XOR<VendorCreateInput, VendorUncheckedCreateInput>
  }

  /**
   * Vendor createMany
   */
  export type VendorCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Vendors.
     */
    data: VendorCreateManyInput | VendorCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Vendor createManyAndReturn
   */
  export type VendorCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vendor
     */
    select?: VendorSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Vendor
     */
    omit?: VendorOmit<ExtArgs> | null
    /**
     * The data used to create many Vendors.
     */
    data: VendorCreateManyInput | VendorCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Vendor update
   */
  export type VendorUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vendor
     */
    select?: VendorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vendor
     */
    omit?: VendorOmit<ExtArgs> | null
    /**
     * The data needed to update a Vendor.
     */
    data: XOR<VendorUpdateInput, VendorUncheckedUpdateInput>
    /**
     * Choose, which Vendor to update.
     */
    where: VendorWhereUniqueInput
  }

  /**
   * Vendor updateMany
   */
  export type VendorUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Vendors.
     */
    data: XOR<VendorUpdateManyMutationInput, VendorUncheckedUpdateManyInput>
    /**
     * Filter which Vendors to update
     */
    where?: VendorWhereInput
    /**
     * Limit how many Vendors to update.
     */
    limit?: number
  }

  /**
   * Vendor updateManyAndReturn
   */
  export type VendorUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vendor
     */
    select?: VendorSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Vendor
     */
    omit?: VendorOmit<ExtArgs> | null
    /**
     * The data used to update Vendors.
     */
    data: XOR<VendorUpdateManyMutationInput, VendorUncheckedUpdateManyInput>
    /**
     * Filter which Vendors to update
     */
    where?: VendorWhereInput
    /**
     * Limit how many Vendors to update.
     */
    limit?: number
  }

  /**
   * Vendor upsert
   */
  export type VendorUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vendor
     */
    select?: VendorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vendor
     */
    omit?: VendorOmit<ExtArgs> | null
    /**
     * The filter to search for the Vendor to update in case it exists.
     */
    where: VendorWhereUniqueInput
    /**
     * In case the Vendor found by the `where` argument doesn't exist, create a new Vendor with this data.
     */
    create: XOR<VendorCreateInput, VendorUncheckedCreateInput>
    /**
     * In case the Vendor was found with the provided `where` argument, update it with this data.
     */
    update: XOR<VendorUpdateInput, VendorUncheckedUpdateInput>
  }

  /**
   * Vendor delete
   */
  export type VendorDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vendor
     */
    select?: VendorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vendor
     */
    omit?: VendorOmit<ExtArgs> | null
    /**
     * Filter which Vendor to delete.
     */
    where: VendorWhereUniqueInput
  }

  /**
   * Vendor deleteMany
   */
  export type VendorDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Vendors to delete
     */
    where?: VendorWhereInput
    /**
     * Limit how many Vendors to delete.
     */
    limit?: number
  }

  /**
   * Vendor without action
   */
  export type VendorDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vendor
     */
    select?: VendorSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vendor
     */
    omit?: VendorOmit<ExtArgs> | null
  }


  /**
   * Model CompanyMembership
   */

  export type AggregateCompanyMembership = {
    _count: CompanyMembershipCountAggregateOutputType | null
    _avg: CompanyMembershipAvgAggregateOutputType | null
    _sum: CompanyMembershipSumAggregateOutputType | null
    _min: CompanyMembershipMinAggregateOutputType | null
    _max: CompanyMembershipMaxAggregateOutputType | null
  }

  export type CompanyMembershipAvgAggregateOutputType = {
    id: number | null
    userId: number | null
    companyId: number | null
  }

  export type CompanyMembershipSumAggregateOutputType = {
    id: number | null
    userId: number | null
    companyId: number | null
  }

  export type CompanyMembershipMinAggregateOutputType = {
    id: number | null
    userId: number | null
    companyId: number | null
    revokedAt: Date | null
    createdAt: Date | null
  }

  export type CompanyMembershipMaxAggregateOutputType = {
    id: number | null
    userId: number | null
    companyId: number | null
    revokedAt: Date | null
    createdAt: Date | null
  }

  export type CompanyMembershipCountAggregateOutputType = {
    id: number
    userId: number
    companyId: number
    revokedAt: number
    createdAt: number
    _all: number
  }


  export type CompanyMembershipAvgAggregateInputType = {
    id?: true
    userId?: true
    companyId?: true
  }

  export type CompanyMembershipSumAggregateInputType = {
    id?: true
    userId?: true
    companyId?: true
  }

  export type CompanyMembershipMinAggregateInputType = {
    id?: true
    userId?: true
    companyId?: true
    revokedAt?: true
    createdAt?: true
  }

  export type CompanyMembershipMaxAggregateInputType = {
    id?: true
    userId?: true
    companyId?: true
    revokedAt?: true
    createdAt?: true
  }

  export type CompanyMembershipCountAggregateInputType = {
    id?: true
    userId?: true
    companyId?: true
    revokedAt?: true
    createdAt?: true
    _all?: true
  }

  export type CompanyMembershipAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CompanyMembership to aggregate.
     */
    where?: CompanyMembershipWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CompanyMemberships to fetch.
     */
    orderBy?: CompanyMembershipOrderByWithRelationInput | CompanyMembershipOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CompanyMembershipWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CompanyMemberships from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CompanyMemberships.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CompanyMemberships
    **/
    _count?: true | CompanyMembershipCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CompanyMembershipAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CompanyMembershipSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CompanyMembershipMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CompanyMembershipMaxAggregateInputType
  }

  export type GetCompanyMembershipAggregateType<T extends CompanyMembershipAggregateArgs> = {
        [P in keyof T & keyof AggregateCompanyMembership]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCompanyMembership[P]>
      : GetScalarType<T[P], AggregateCompanyMembership[P]>
  }




  export type CompanyMembershipGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CompanyMembershipWhereInput
    orderBy?: CompanyMembershipOrderByWithAggregationInput | CompanyMembershipOrderByWithAggregationInput[]
    by: CompanyMembershipScalarFieldEnum[] | CompanyMembershipScalarFieldEnum
    having?: CompanyMembershipScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CompanyMembershipCountAggregateInputType | true
    _avg?: CompanyMembershipAvgAggregateInputType
    _sum?: CompanyMembershipSumAggregateInputType
    _min?: CompanyMembershipMinAggregateInputType
    _max?: CompanyMembershipMaxAggregateInputType
  }

  export type CompanyMembershipGroupByOutputType = {
    id: number
    userId: number
    companyId: number
    revokedAt: Date | null
    createdAt: Date
    _count: CompanyMembershipCountAggregateOutputType | null
    _avg: CompanyMembershipAvgAggregateOutputType | null
    _sum: CompanyMembershipSumAggregateOutputType | null
    _min: CompanyMembershipMinAggregateOutputType | null
    _max: CompanyMembershipMaxAggregateOutputType | null
  }

  type GetCompanyMembershipGroupByPayload<T extends CompanyMembershipGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CompanyMembershipGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CompanyMembershipGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CompanyMembershipGroupByOutputType[P]>
            : GetScalarType<T[P], CompanyMembershipGroupByOutputType[P]>
        }
      >
    >


  export type CompanyMembershipSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    companyId?: boolean
    revokedAt?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    siteGrants?: boolean | CompanyMembership$siteGrantsArgs<ExtArgs>
    _count?: boolean | CompanyMembershipCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["companyMembership"]>

  export type CompanyMembershipSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    companyId?: boolean
    revokedAt?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["companyMembership"]>

  export type CompanyMembershipSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    companyId?: boolean
    revokedAt?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["companyMembership"]>

  export type CompanyMembershipSelectScalar = {
    id?: boolean
    userId?: boolean
    companyId?: boolean
    revokedAt?: boolean
    createdAt?: boolean
  }

  export type CompanyMembershipOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "companyId" | "revokedAt" | "createdAt", ExtArgs["result"]["companyMembership"]>
  export type CompanyMembershipInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    siteGrants?: boolean | CompanyMembership$siteGrantsArgs<ExtArgs>
    _count?: boolean | CompanyMembershipCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type CompanyMembershipIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type CompanyMembershipIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $CompanyMembershipPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CompanyMembership"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      siteGrants: Prisma.$SupplySiteAccessGrantPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      userId: number
      companyId: number
      revokedAt: Date | null
      createdAt: Date
    }, ExtArgs["result"]["companyMembership"]>
    composites: {}
  }

  type CompanyMembershipGetPayload<S extends boolean | null | undefined | CompanyMembershipDefaultArgs> = $Result.GetResult<Prisma.$CompanyMembershipPayload, S>

  type CompanyMembershipCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CompanyMembershipFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CompanyMembershipCountAggregateInputType | true
    }

  export interface CompanyMembershipDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CompanyMembership'], meta: { name: 'CompanyMembership' } }
    /**
     * Find zero or one CompanyMembership that matches the filter.
     * @param {CompanyMembershipFindUniqueArgs} args - Arguments to find a CompanyMembership
     * @example
     * // Get one CompanyMembership
     * const companyMembership = await prisma.companyMembership.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CompanyMembershipFindUniqueArgs>(args: SelectSubset<T, CompanyMembershipFindUniqueArgs<ExtArgs>>): Prisma__CompanyMembershipClient<$Result.GetResult<Prisma.$CompanyMembershipPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one CompanyMembership that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CompanyMembershipFindUniqueOrThrowArgs} args - Arguments to find a CompanyMembership
     * @example
     * // Get one CompanyMembership
     * const companyMembership = await prisma.companyMembership.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CompanyMembershipFindUniqueOrThrowArgs>(args: SelectSubset<T, CompanyMembershipFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CompanyMembershipClient<$Result.GetResult<Prisma.$CompanyMembershipPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CompanyMembership that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyMembershipFindFirstArgs} args - Arguments to find a CompanyMembership
     * @example
     * // Get one CompanyMembership
     * const companyMembership = await prisma.companyMembership.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CompanyMembershipFindFirstArgs>(args?: SelectSubset<T, CompanyMembershipFindFirstArgs<ExtArgs>>): Prisma__CompanyMembershipClient<$Result.GetResult<Prisma.$CompanyMembershipPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CompanyMembership that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyMembershipFindFirstOrThrowArgs} args - Arguments to find a CompanyMembership
     * @example
     * // Get one CompanyMembership
     * const companyMembership = await prisma.companyMembership.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CompanyMembershipFindFirstOrThrowArgs>(args?: SelectSubset<T, CompanyMembershipFindFirstOrThrowArgs<ExtArgs>>): Prisma__CompanyMembershipClient<$Result.GetResult<Prisma.$CompanyMembershipPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more CompanyMemberships that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyMembershipFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CompanyMemberships
     * const companyMemberships = await prisma.companyMembership.findMany()
     * 
     * // Get first 10 CompanyMemberships
     * const companyMemberships = await prisma.companyMembership.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const companyMembershipWithIdOnly = await prisma.companyMembership.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CompanyMembershipFindManyArgs>(args?: SelectSubset<T, CompanyMembershipFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CompanyMembershipPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a CompanyMembership.
     * @param {CompanyMembershipCreateArgs} args - Arguments to create a CompanyMembership.
     * @example
     * // Create one CompanyMembership
     * const CompanyMembership = await prisma.companyMembership.create({
     *   data: {
     *     // ... data to create a CompanyMembership
     *   }
     * })
     * 
     */
    create<T extends CompanyMembershipCreateArgs>(args: SelectSubset<T, CompanyMembershipCreateArgs<ExtArgs>>): Prisma__CompanyMembershipClient<$Result.GetResult<Prisma.$CompanyMembershipPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many CompanyMemberships.
     * @param {CompanyMembershipCreateManyArgs} args - Arguments to create many CompanyMemberships.
     * @example
     * // Create many CompanyMemberships
     * const companyMembership = await prisma.companyMembership.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CompanyMembershipCreateManyArgs>(args?: SelectSubset<T, CompanyMembershipCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CompanyMemberships and returns the data saved in the database.
     * @param {CompanyMembershipCreateManyAndReturnArgs} args - Arguments to create many CompanyMemberships.
     * @example
     * // Create many CompanyMemberships
     * const companyMembership = await prisma.companyMembership.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CompanyMemberships and only return the `id`
     * const companyMembershipWithIdOnly = await prisma.companyMembership.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CompanyMembershipCreateManyAndReturnArgs>(args?: SelectSubset<T, CompanyMembershipCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CompanyMembershipPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a CompanyMembership.
     * @param {CompanyMembershipDeleteArgs} args - Arguments to delete one CompanyMembership.
     * @example
     * // Delete one CompanyMembership
     * const CompanyMembership = await prisma.companyMembership.delete({
     *   where: {
     *     // ... filter to delete one CompanyMembership
     *   }
     * })
     * 
     */
    delete<T extends CompanyMembershipDeleteArgs>(args: SelectSubset<T, CompanyMembershipDeleteArgs<ExtArgs>>): Prisma__CompanyMembershipClient<$Result.GetResult<Prisma.$CompanyMembershipPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one CompanyMembership.
     * @param {CompanyMembershipUpdateArgs} args - Arguments to update one CompanyMembership.
     * @example
     * // Update one CompanyMembership
     * const companyMembership = await prisma.companyMembership.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CompanyMembershipUpdateArgs>(args: SelectSubset<T, CompanyMembershipUpdateArgs<ExtArgs>>): Prisma__CompanyMembershipClient<$Result.GetResult<Prisma.$CompanyMembershipPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more CompanyMemberships.
     * @param {CompanyMembershipDeleteManyArgs} args - Arguments to filter CompanyMemberships to delete.
     * @example
     * // Delete a few CompanyMemberships
     * const { count } = await prisma.companyMembership.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CompanyMembershipDeleteManyArgs>(args?: SelectSubset<T, CompanyMembershipDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CompanyMemberships.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyMembershipUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CompanyMemberships
     * const companyMembership = await prisma.companyMembership.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CompanyMembershipUpdateManyArgs>(args: SelectSubset<T, CompanyMembershipUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CompanyMemberships and returns the data updated in the database.
     * @param {CompanyMembershipUpdateManyAndReturnArgs} args - Arguments to update many CompanyMemberships.
     * @example
     * // Update many CompanyMemberships
     * const companyMembership = await prisma.companyMembership.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more CompanyMemberships and only return the `id`
     * const companyMembershipWithIdOnly = await prisma.companyMembership.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CompanyMembershipUpdateManyAndReturnArgs>(args: SelectSubset<T, CompanyMembershipUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CompanyMembershipPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one CompanyMembership.
     * @param {CompanyMembershipUpsertArgs} args - Arguments to update or create a CompanyMembership.
     * @example
     * // Update or create a CompanyMembership
     * const companyMembership = await prisma.companyMembership.upsert({
     *   create: {
     *     // ... data to create a CompanyMembership
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CompanyMembership we want to update
     *   }
     * })
     */
    upsert<T extends CompanyMembershipUpsertArgs>(args: SelectSubset<T, CompanyMembershipUpsertArgs<ExtArgs>>): Prisma__CompanyMembershipClient<$Result.GetResult<Prisma.$CompanyMembershipPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of CompanyMemberships.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyMembershipCountArgs} args - Arguments to filter CompanyMemberships to count.
     * @example
     * // Count the number of CompanyMemberships
     * const count = await prisma.companyMembership.count({
     *   where: {
     *     // ... the filter for the CompanyMemberships we want to count
     *   }
     * })
    **/
    count<T extends CompanyMembershipCountArgs>(
      args?: Subset<T, CompanyMembershipCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CompanyMembershipCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CompanyMembership.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyMembershipAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CompanyMembershipAggregateArgs>(args: Subset<T, CompanyMembershipAggregateArgs>): Prisma.PrismaPromise<GetCompanyMembershipAggregateType<T>>

    /**
     * Group by CompanyMembership.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyMembershipGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CompanyMembershipGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CompanyMembershipGroupByArgs['orderBy'] }
        : { orderBy?: CompanyMembershipGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CompanyMembershipGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCompanyMembershipGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CompanyMembership model
   */
  readonly fields: CompanyMembershipFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CompanyMembership.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CompanyMembershipClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    siteGrants<T extends CompanyMembership$siteGrantsArgs<ExtArgs> = {}>(args?: Subset<T, CompanyMembership$siteGrantsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SupplySiteAccessGrantPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the CompanyMembership model
   */
  interface CompanyMembershipFieldRefs {
    readonly id: FieldRef<"CompanyMembership", 'Int'>
    readonly userId: FieldRef<"CompanyMembership", 'Int'>
    readonly companyId: FieldRef<"CompanyMembership", 'Int'>
    readonly revokedAt: FieldRef<"CompanyMembership", 'DateTime'>
    readonly createdAt: FieldRef<"CompanyMembership", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * CompanyMembership findUnique
   */
  export type CompanyMembershipFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CompanyMembership
     */
    select?: CompanyMembershipSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CompanyMembership
     */
    omit?: CompanyMembershipOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyMembershipInclude<ExtArgs> | null
    /**
     * Filter, which CompanyMembership to fetch.
     */
    where: CompanyMembershipWhereUniqueInput
  }

  /**
   * CompanyMembership findUniqueOrThrow
   */
  export type CompanyMembershipFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CompanyMembership
     */
    select?: CompanyMembershipSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CompanyMembership
     */
    omit?: CompanyMembershipOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyMembershipInclude<ExtArgs> | null
    /**
     * Filter, which CompanyMembership to fetch.
     */
    where: CompanyMembershipWhereUniqueInput
  }

  /**
   * CompanyMembership findFirst
   */
  export type CompanyMembershipFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CompanyMembership
     */
    select?: CompanyMembershipSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CompanyMembership
     */
    omit?: CompanyMembershipOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyMembershipInclude<ExtArgs> | null
    /**
     * Filter, which CompanyMembership to fetch.
     */
    where?: CompanyMembershipWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CompanyMemberships to fetch.
     */
    orderBy?: CompanyMembershipOrderByWithRelationInput | CompanyMembershipOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CompanyMemberships.
     */
    cursor?: CompanyMembershipWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CompanyMemberships from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CompanyMemberships.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CompanyMemberships.
     */
    distinct?: CompanyMembershipScalarFieldEnum | CompanyMembershipScalarFieldEnum[]
  }

  /**
   * CompanyMembership findFirstOrThrow
   */
  export type CompanyMembershipFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CompanyMembership
     */
    select?: CompanyMembershipSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CompanyMembership
     */
    omit?: CompanyMembershipOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyMembershipInclude<ExtArgs> | null
    /**
     * Filter, which CompanyMembership to fetch.
     */
    where?: CompanyMembershipWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CompanyMemberships to fetch.
     */
    orderBy?: CompanyMembershipOrderByWithRelationInput | CompanyMembershipOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CompanyMemberships.
     */
    cursor?: CompanyMembershipWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CompanyMemberships from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CompanyMemberships.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CompanyMemberships.
     */
    distinct?: CompanyMembershipScalarFieldEnum | CompanyMembershipScalarFieldEnum[]
  }

  /**
   * CompanyMembership findMany
   */
  export type CompanyMembershipFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CompanyMembership
     */
    select?: CompanyMembershipSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CompanyMembership
     */
    omit?: CompanyMembershipOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyMembershipInclude<ExtArgs> | null
    /**
     * Filter, which CompanyMemberships to fetch.
     */
    where?: CompanyMembershipWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CompanyMemberships to fetch.
     */
    orderBy?: CompanyMembershipOrderByWithRelationInput | CompanyMembershipOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CompanyMemberships.
     */
    cursor?: CompanyMembershipWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CompanyMemberships from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CompanyMemberships.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CompanyMemberships.
     */
    distinct?: CompanyMembershipScalarFieldEnum | CompanyMembershipScalarFieldEnum[]
  }

  /**
   * CompanyMembership create
   */
  export type CompanyMembershipCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CompanyMembership
     */
    select?: CompanyMembershipSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CompanyMembership
     */
    omit?: CompanyMembershipOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyMembershipInclude<ExtArgs> | null
    /**
     * The data needed to create a CompanyMembership.
     */
    data: XOR<CompanyMembershipCreateInput, CompanyMembershipUncheckedCreateInput>
  }

  /**
   * CompanyMembership createMany
   */
  export type CompanyMembershipCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CompanyMemberships.
     */
    data: CompanyMembershipCreateManyInput | CompanyMembershipCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CompanyMembership createManyAndReturn
   */
  export type CompanyMembershipCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CompanyMembership
     */
    select?: CompanyMembershipSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CompanyMembership
     */
    omit?: CompanyMembershipOmit<ExtArgs> | null
    /**
     * The data used to create many CompanyMemberships.
     */
    data: CompanyMembershipCreateManyInput | CompanyMembershipCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyMembershipIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * CompanyMembership update
   */
  export type CompanyMembershipUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CompanyMembership
     */
    select?: CompanyMembershipSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CompanyMembership
     */
    omit?: CompanyMembershipOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyMembershipInclude<ExtArgs> | null
    /**
     * The data needed to update a CompanyMembership.
     */
    data: XOR<CompanyMembershipUpdateInput, CompanyMembershipUncheckedUpdateInput>
    /**
     * Choose, which CompanyMembership to update.
     */
    where: CompanyMembershipWhereUniqueInput
  }

  /**
   * CompanyMembership updateMany
   */
  export type CompanyMembershipUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CompanyMemberships.
     */
    data: XOR<CompanyMembershipUpdateManyMutationInput, CompanyMembershipUncheckedUpdateManyInput>
    /**
     * Filter which CompanyMemberships to update
     */
    where?: CompanyMembershipWhereInput
    /**
     * Limit how many CompanyMemberships to update.
     */
    limit?: number
  }

  /**
   * CompanyMembership updateManyAndReturn
   */
  export type CompanyMembershipUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CompanyMembership
     */
    select?: CompanyMembershipSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CompanyMembership
     */
    omit?: CompanyMembershipOmit<ExtArgs> | null
    /**
     * The data used to update CompanyMemberships.
     */
    data: XOR<CompanyMembershipUpdateManyMutationInput, CompanyMembershipUncheckedUpdateManyInput>
    /**
     * Filter which CompanyMemberships to update
     */
    where?: CompanyMembershipWhereInput
    /**
     * Limit how many CompanyMemberships to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyMembershipIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * CompanyMembership upsert
   */
  export type CompanyMembershipUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CompanyMembership
     */
    select?: CompanyMembershipSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CompanyMembership
     */
    omit?: CompanyMembershipOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyMembershipInclude<ExtArgs> | null
    /**
     * The filter to search for the CompanyMembership to update in case it exists.
     */
    where: CompanyMembershipWhereUniqueInput
    /**
     * In case the CompanyMembership found by the `where` argument doesn't exist, create a new CompanyMembership with this data.
     */
    create: XOR<CompanyMembershipCreateInput, CompanyMembershipUncheckedCreateInput>
    /**
     * In case the CompanyMembership was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CompanyMembershipUpdateInput, CompanyMembershipUncheckedUpdateInput>
  }

  /**
   * CompanyMembership delete
   */
  export type CompanyMembershipDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CompanyMembership
     */
    select?: CompanyMembershipSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CompanyMembership
     */
    omit?: CompanyMembershipOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyMembershipInclude<ExtArgs> | null
    /**
     * Filter which CompanyMembership to delete.
     */
    where: CompanyMembershipWhereUniqueInput
  }

  /**
   * CompanyMembership deleteMany
   */
  export type CompanyMembershipDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CompanyMemberships to delete
     */
    where?: CompanyMembershipWhereInput
    /**
     * Limit how many CompanyMemberships to delete.
     */
    limit?: number
  }

  /**
   * CompanyMembership.siteGrants
   */
  export type CompanyMembership$siteGrantsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupplySiteAccessGrant
     */
    select?: SupplySiteAccessGrantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SupplySiteAccessGrant
     */
    omit?: SupplySiteAccessGrantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupplySiteAccessGrantInclude<ExtArgs> | null
    where?: SupplySiteAccessGrantWhereInput
    orderBy?: SupplySiteAccessGrantOrderByWithRelationInput | SupplySiteAccessGrantOrderByWithRelationInput[]
    cursor?: SupplySiteAccessGrantWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SupplySiteAccessGrantScalarFieldEnum | SupplySiteAccessGrantScalarFieldEnum[]
  }

  /**
   * CompanyMembership without action
   */
  export type CompanyMembershipDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CompanyMembership
     */
    select?: CompanyMembershipSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CompanyMembership
     */
    omit?: CompanyMembershipOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompanyMembershipInclude<ExtArgs> | null
  }


  /**
   * Model SupplySiteAccessGrant
   */

  export type AggregateSupplySiteAccessGrant = {
    _count: SupplySiteAccessGrantCountAggregateOutputType | null
    _avg: SupplySiteAccessGrantAvgAggregateOutputType | null
    _sum: SupplySiteAccessGrantSumAggregateOutputType | null
    _min: SupplySiteAccessGrantMinAggregateOutputType | null
    _max: SupplySiteAccessGrantMaxAggregateOutputType | null
  }

  export type SupplySiteAccessGrantAvgAggregateOutputType = {
    membershipId: number | null
    siteId: number | null
  }

  export type SupplySiteAccessGrantSumAggregateOutputType = {
    membershipId: number | null
    siteId: number | null
  }

  export type SupplySiteAccessGrantMinAggregateOutputType = {
    membershipId: number | null
    siteId: number | null
    role: $Enums.SupplySiteRole | null
    revokedAt: Date | null
    createdAt: Date | null
  }

  export type SupplySiteAccessGrantMaxAggregateOutputType = {
    membershipId: number | null
    siteId: number | null
    role: $Enums.SupplySiteRole | null
    revokedAt: Date | null
    createdAt: Date | null
  }

  export type SupplySiteAccessGrantCountAggregateOutputType = {
    membershipId: number
    siteId: number
    role: number
    revokedAt: number
    createdAt: number
    _all: number
  }


  export type SupplySiteAccessGrantAvgAggregateInputType = {
    membershipId?: true
    siteId?: true
  }

  export type SupplySiteAccessGrantSumAggregateInputType = {
    membershipId?: true
    siteId?: true
  }

  export type SupplySiteAccessGrantMinAggregateInputType = {
    membershipId?: true
    siteId?: true
    role?: true
    revokedAt?: true
    createdAt?: true
  }

  export type SupplySiteAccessGrantMaxAggregateInputType = {
    membershipId?: true
    siteId?: true
    role?: true
    revokedAt?: true
    createdAt?: true
  }

  export type SupplySiteAccessGrantCountAggregateInputType = {
    membershipId?: true
    siteId?: true
    role?: true
    revokedAt?: true
    createdAt?: true
    _all?: true
  }

  export type SupplySiteAccessGrantAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SupplySiteAccessGrant to aggregate.
     */
    where?: SupplySiteAccessGrantWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SupplySiteAccessGrants to fetch.
     */
    orderBy?: SupplySiteAccessGrantOrderByWithRelationInput | SupplySiteAccessGrantOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SupplySiteAccessGrantWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SupplySiteAccessGrants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SupplySiteAccessGrants.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SupplySiteAccessGrants
    **/
    _count?: true | SupplySiteAccessGrantCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SupplySiteAccessGrantAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SupplySiteAccessGrantSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SupplySiteAccessGrantMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SupplySiteAccessGrantMaxAggregateInputType
  }

  export type GetSupplySiteAccessGrantAggregateType<T extends SupplySiteAccessGrantAggregateArgs> = {
        [P in keyof T & keyof AggregateSupplySiteAccessGrant]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSupplySiteAccessGrant[P]>
      : GetScalarType<T[P], AggregateSupplySiteAccessGrant[P]>
  }




  export type SupplySiteAccessGrantGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SupplySiteAccessGrantWhereInput
    orderBy?: SupplySiteAccessGrantOrderByWithAggregationInput | SupplySiteAccessGrantOrderByWithAggregationInput[]
    by: SupplySiteAccessGrantScalarFieldEnum[] | SupplySiteAccessGrantScalarFieldEnum
    having?: SupplySiteAccessGrantScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SupplySiteAccessGrantCountAggregateInputType | true
    _avg?: SupplySiteAccessGrantAvgAggregateInputType
    _sum?: SupplySiteAccessGrantSumAggregateInputType
    _min?: SupplySiteAccessGrantMinAggregateInputType
    _max?: SupplySiteAccessGrantMaxAggregateInputType
  }

  export type SupplySiteAccessGrantGroupByOutputType = {
    membershipId: number
    siteId: number
    role: $Enums.SupplySiteRole
    revokedAt: Date | null
    createdAt: Date
    _count: SupplySiteAccessGrantCountAggregateOutputType | null
    _avg: SupplySiteAccessGrantAvgAggregateOutputType | null
    _sum: SupplySiteAccessGrantSumAggregateOutputType | null
    _min: SupplySiteAccessGrantMinAggregateOutputType | null
    _max: SupplySiteAccessGrantMaxAggregateOutputType | null
  }

  type GetSupplySiteAccessGrantGroupByPayload<T extends SupplySiteAccessGrantGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SupplySiteAccessGrantGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SupplySiteAccessGrantGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SupplySiteAccessGrantGroupByOutputType[P]>
            : GetScalarType<T[P], SupplySiteAccessGrantGroupByOutputType[P]>
        }
      >
    >


  export type SupplySiteAccessGrantSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    membershipId?: boolean
    siteId?: boolean
    role?: boolean
    revokedAt?: boolean
    createdAt?: boolean
    membership?: boolean | CompanyMembershipDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["supplySiteAccessGrant"]>

  export type SupplySiteAccessGrantSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    membershipId?: boolean
    siteId?: boolean
    role?: boolean
    revokedAt?: boolean
    createdAt?: boolean
    membership?: boolean | CompanyMembershipDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["supplySiteAccessGrant"]>

  export type SupplySiteAccessGrantSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    membershipId?: boolean
    siteId?: boolean
    role?: boolean
    revokedAt?: boolean
    createdAt?: boolean
    membership?: boolean | CompanyMembershipDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["supplySiteAccessGrant"]>

  export type SupplySiteAccessGrantSelectScalar = {
    membershipId?: boolean
    siteId?: boolean
    role?: boolean
    revokedAt?: boolean
    createdAt?: boolean
  }

  export type SupplySiteAccessGrantOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"membershipId" | "siteId" | "role" | "revokedAt" | "createdAt", ExtArgs["result"]["supplySiteAccessGrant"]>
  export type SupplySiteAccessGrantInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    membership?: boolean | CompanyMembershipDefaultArgs<ExtArgs>
  }
  export type SupplySiteAccessGrantIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    membership?: boolean | CompanyMembershipDefaultArgs<ExtArgs>
  }
  export type SupplySiteAccessGrantIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    membership?: boolean | CompanyMembershipDefaultArgs<ExtArgs>
  }

  export type $SupplySiteAccessGrantPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SupplySiteAccessGrant"
    objects: {
      membership: Prisma.$CompanyMembershipPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      membershipId: number
      siteId: number
      role: $Enums.SupplySiteRole
      revokedAt: Date | null
      createdAt: Date
    }, ExtArgs["result"]["supplySiteAccessGrant"]>
    composites: {}
  }

  type SupplySiteAccessGrantGetPayload<S extends boolean | null | undefined | SupplySiteAccessGrantDefaultArgs> = $Result.GetResult<Prisma.$SupplySiteAccessGrantPayload, S>

  type SupplySiteAccessGrantCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SupplySiteAccessGrantFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SupplySiteAccessGrantCountAggregateInputType | true
    }

  export interface SupplySiteAccessGrantDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SupplySiteAccessGrant'], meta: { name: 'SupplySiteAccessGrant' } }
    /**
     * Find zero or one SupplySiteAccessGrant that matches the filter.
     * @param {SupplySiteAccessGrantFindUniqueArgs} args - Arguments to find a SupplySiteAccessGrant
     * @example
     * // Get one SupplySiteAccessGrant
     * const supplySiteAccessGrant = await prisma.supplySiteAccessGrant.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SupplySiteAccessGrantFindUniqueArgs>(args: SelectSubset<T, SupplySiteAccessGrantFindUniqueArgs<ExtArgs>>): Prisma__SupplySiteAccessGrantClient<$Result.GetResult<Prisma.$SupplySiteAccessGrantPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one SupplySiteAccessGrant that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SupplySiteAccessGrantFindUniqueOrThrowArgs} args - Arguments to find a SupplySiteAccessGrant
     * @example
     * // Get one SupplySiteAccessGrant
     * const supplySiteAccessGrant = await prisma.supplySiteAccessGrant.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SupplySiteAccessGrantFindUniqueOrThrowArgs>(args: SelectSubset<T, SupplySiteAccessGrantFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SupplySiteAccessGrantClient<$Result.GetResult<Prisma.$SupplySiteAccessGrantPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SupplySiteAccessGrant that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupplySiteAccessGrantFindFirstArgs} args - Arguments to find a SupplySiteAccessGrant
     * @example
     * // Get one SupplySiteAccessGrant
     * const supplySiteAccessGrant = await prisma.supplySiteAccessGrant.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SupplySiteAccessGrantFindFirstArgs>(args?: SelectSubset<T, SupplySiteAccessGrantFindFirstArgs<ExtArgs>>): Prisma__SupplySiteAccessGrantClient<$Result.GetResult<Prisma.$SupplySiteAccessGrantPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SupplySiteAccessGrant that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupplySiteAccessGrantFindFirstOrThrowArgs} args - Arguments to find a SupplySiteAccessGrant
     * @example
     * // Get one SupplySiteAccessGrant
     * const supplySiteAccessGrant = await prisma.supplySiteAccessGrant.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SupplySiteAccessGrantFindFirstOrThrowArgs>(args?: SelectSubset<T, SupplySiteAccessGrantFindFirstOrThrowArgs<ExtArgs>>): Prisma__SupplySiteAccessGrantClient<$Result.GetResult<Prisma.$SupplySiteAccessGrantPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more SupplySiteAccessGrants that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupplySiteAccessGrantFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SupplySiteAccessGrants
     * const supplySiteAccessGrants = await prisma.supplySiteAccessGrant.findMany()
     * 
     * // Get first 10 SupplySiteAccessGrants
     * const supplySiteAccessGrants = await prisma.supplySiteAccessGrant.findMany({ take: 10 })
     * 
     * // Only select the `membershipId`
     * const supplySiteAccessGrantWithMembershipIdOnly = await prisma.supplySiteAccessGrant.findMany({ select: { membershipId: true } })
     * 
     */
    findMany<T extends SupplySiteAccessGrantFindManyArgs>(args?: SelectSubset<T, SupplySiteAccessGrantFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SupplySiteAccessGrantPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a SupplySiteAccessGrant.
     * @param {SupplySiteAccessGrantCreateArgs} args - Arguments to create a SupplySiteAccessGrant.
     * @example
     * // Create one SupplySiteAccessGrant
     * const SupplySiteAccessGrant = await prisma.supplySiteAccessGrant.create({
     *   data: {
     *     // ... data to create a SupplySiteAccessGrant
     *   }
     * })
     * 
     */
    create<T extends SupplySiteAccessGrantCreateArgs>(args: SelectSubset<T, SupplySiteAccessGrantCreateArgs<ExtArgs>>): Prisma__SupplySiteAccessGrantClient<$Result.GetResult<Prisma.$SupplySiteAccessGrantPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many SupplySiteAccessGrants.
     * @param {SupplySiteAccessGrantCreateManyArgs} args - Arguments to create many SupplySiteAccessGrants.
     * @example
     * // Create many SupplySiteAccessGrants
     * const supplySiteAccessGrant = await prisma.supplySiteAccessGrant.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SupplySiteAccessGrantCreateManyArgs>(args?: SelectSubset<T, SupplySiteAccessGrantCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SupplySiteAccessGrants and returns the data saved in the database.
     * @param {SupplySiteAccessGrantCreateManyAndReturnArgs} args - Arguments to create many SupplySiteAccessGrants.
     * @example
     * // Create many SupplySiteAccessGrants
     * const supplySiteAccessGrant = await prisma.supplySiteAccessGrant.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SupplySiteAccessGrants and only return the `membershipId`
     * const supplySiteAccessGrantWithMembershipIdOnly = await prisma.supplySiteAccessGrant.createManyAndReturn({
     *   select: { membershipId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SupplySiteAccessGrantCreateManyAndReturnArgs>(args?: SelectSubset<T, SupplySiteAccessGrantCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SupplySiteAccessGrantPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a SupplySiteAccessGrant.
     * @param {SupplySiteAccessGrantDeleteArgs} args - Arguments to delete one SupplySiteAccessGrant.
     * @example
     * // Delete one SupplySiteAccessGrant
     * const SupplySiteAccessGrant = await prisma.supplySiteAccessGrant.delete({
     *   where: {
     *     // ... filter to delete one SupplySiteAccessGrant
     *   }
     * })
     * 
     */
    delete<T extends SupplySiteAccessGrantDeleteArgs>(args: SelectSubset<T, SupplySiteAccessGrantDeleteArgs<ExtArgs>>): Prisma__SupplySiteAccessGrantClient<$Result.GetResult<Prisma.$SupplySiteAccessGrantPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one SupplySiteAccessGrant.
     * @param {SupplySiteAccessGrantUpdateArgs} args - Arguments to update one SupplySiteAccessGrant.
     * @example
     * // Update one SupplySiteAccessGrant
     * const supplySiteAccessGrant = await prisma.supplySiteAccessGrant.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SupplySiteAccessGrantUpdateArgs>(args: SelectSubset<T, SupplySiteAccessGrantUpdateArgs<ExtArgs>>): Prisma__SupplySiteAccessGrantClient<$Result.GetResult<Prisma.$SupplySiteAccessGrantPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more SupplySiteAccessGrants.
     * @param {SupplySiteAccessGrantDeleteManyArgs} args - Arguments to filter SupplySiteAccessGrants to delete.
     * @example
     * // Delete a few SupplySiteAccessGrants
     * const { count } = await prisma.supplySiteAccessGrant.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SupplySiteAccessGrantDeleteManyArgs>(args?: SelectSubset<T, SupplySiteAccessGrantDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SupplySiteAccessGrants.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupplySiteAccessGrantUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SupplySiteAccessGrants
     * const supplySiteAccessGrant = await prisma.supplySiteAccessGrant.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SupplySiteAccessGrantUpdateManyArgs>(args: SelectSubset<T, SupplySiteAccessGrantUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SupplySiteAccessGrants and returns the data updated in the database.
     * @param {SupplySiteAccessGrantUpdateManyAndReturnArgs} args - Arguments to update many SupplySiteAccessGrants.
     * @example
     * // Update many SupplySiteAccessGrants
     * const supplySiteAccessGrant = await prisma.supplySiteAccessGrant.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more SupplySiteAccessGrants and only return the `membershipId`
     * const supplySiteAccessGrantWithMembershipIdOnly = await prisma.supplySiteAccessGrant.updateManyAndReturn({
     *   select: { membershipId: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SupplySiteAccessGrantUpdateManyAndReturnArgs>(args: SelectSubset<T, SupplySiteAccessGrantUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SupplySiteAccessGrantPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one SupplySiteAccessGrant.
     * @param {SupplySiteAccessGrantUpsertArgs} args - Arguments to update or create a SupplySiteAccessGrant.
     * @example
     * // Update or create a SupplySiteAccessGrant
     * const supplySiteAccessGrant = await prisma.supplySiteAccessGrant.upsert({
     *   create: {
     *     // ... data to create a SupplySiteAccessGrant
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SupplySiteAccessGrant we want to update
     *   }
     * })
     */
    upsert<T extends SupplySiteAccessGrantUpsertArgs>(args: SelectSubset<T, SupplySiteAccessGrantUpsertArgs<ExtArgs>>): Prisma__SupplySiteAccessGrantClient<$Result.GetResult<Prisma.$SupplySiteAccessGrantPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of SupplySiteAccessGrants.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupplySiteAccessGrantCountArgs} args - Arguments to filter SupplySiteAccessGrants to count.
     * @example
     * // Count the number of SupplySiteAccessGrants
     * const count = await prisma.supplySiteAccessGrant.count({
     *   where: {
     *     // ... the filter for the SupplySiteAccessGrants we want to count
     *   }
     * })
    **/
    count<T extends SupplySiteAccessGrantCountArgs>(
      args?: Subset<T, SupplySiteAccessGrantCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SupplySiteAccessGrantCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SupplySiteAccessGrant.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupplySiteAccessGrantAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SupplySiteAccessGrantAggregateArgs>(args: Subset<T, SupplySiteAccessGrantAggregateArgs>): Prisma.PrismaPromise<GetSupplySiteAccessGrantAggregateType<T>>

    /**
     * Group by SupplySiteAccessGrant.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupplySiteAccessGrantGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SupplySiteAccessGrantGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SupplySiteAccessGrantGroupByArgs['orderBy'] }
        : { orderBy?: SupplySiteAccessGrantGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SupplySiteAccessGrantGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSupplySiteAccessGrantGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SupplySiteAccessGrant model
   */
  readonly fields: SupplySiteAccessGrantFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SupplySiteAccessGrant.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SupplySiteAccessGrantClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    membership<T extends CompanyMembershipDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CompanyMembershipDefaultArgs<ExtArgs>>): Prisma__CompanyMembershipClient<$Result.GetResult<Prisma.$CompanyMembershipPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the SupplySiteAccessGrant model
   */
  interface SupplySiteAccessGrantFieldRefs {
    readonly membershipId: FieldRef<"SupplySiteAccessGrant", 'Int'>
    readonly siteId: FieldRef<"SupplySiteAccessGrant", 'Int'>
    readonly role: FieldRef<"SupplySiteAccessGrant", 'SupplySiteRole'>
    readonly revokedAt: FieldRef<"SupplySiteAccessGrant", 'DateTime'>
    readonly createdAt: FieldRef<"SupplySiteAccessGrant", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * SupplySiteAccessGrant findUnique
   */
  export type SupplySiteAccessGrantFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupplySiteAccessGrant
     */
    select?: SupplySiteAccessGrantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SupplySiteAccessGrant
     */
    omit?: SupplySiteAccessGrantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupplySiteAccessGrantInclude<ExtArgs> | null
    /**
     * Filter, which SupplySiteAccessGrant to fetch.
     */
    where: SupplySiteAccessGrantWhereUniqueInput
  }

  /**
   * SupplySiteAccessGrant findUniqueOrThrow
   */
  export type SupplySiteAccessGrantFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupplySiteAccessGrant
     */
    select?: SupplySiteAccessGrantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SupplySiteAccessGrant
     */
    omit?: SupplySiteAccessGrantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupplySiteAccessGrantInclude<ExtArgs> | null
    /**
     * Filter, which SupplySiteAccessGrant to fetch.
     */
    where: SupplySiteAccessGrantWhereUniqueInput
  }

  /**
   * SupplySiteAccessGrant findFirst
   */
  export type SupplySiteAccessGrantFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupplySiteAccessGrant
     */
    select?: SupplySiteAccessGrantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SupplySiteAccessGrant
     */
    omit?: SupplySiteAccessGrantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupplySiteAccessGrantInclude<ExtArgs> | null
    /**
     * Filter, which SupplySiteAccessGrant to fetch.
     */
    where?: SupplySiteAccessGrantWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SupplySiteAccessGrants to fetch.
     */
    orderBy?: SupplySiteAccessGrantOrderByWithRelationInput | SupplySiteAccessGrantOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SupplySiteAccessGrants.
     */
    cursor?: SupplySiteAccessGrantWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SupplySiteAccessGrants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SupplySiteAccessGrants.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SupplySiteAccessGrants.
     */
    distinct?: SupplySiteAccessGrantScalarFieldEnum | SupplySiteAccessGrantScalarFieldEnum[]
  }

  /**
   * SupplySiteAccessGrant findFirstOrThrow
   */
  export type SupplySiteAccessGrantFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupplySiteAccessGrant
     */
    select?: SupplySiteAccessGrantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SupplySiteAccessGrant
     */
    omit?: SupplySiteAccessGrantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupplySiteAccessGrantInclude<ExtArgs> | null
    /**
     * Filter, which SupplySiteAccessGrant to fetch.
     */
    where?: SupplySiteAccessGrantWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SupplySiteAccessGrants to fetch.
     */
    orderBy?: SupplySiteAccessGrantOrderByWithRelationInput | SupplySiteAccessGrantOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SupplySiteAccessGrants.
     */
    cursor?: SupplySiteAccessGrantWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SupplySiteAccessGrants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SupplySiteAccessGrants.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SupplySiteAccessGrants.
     */
    distinct?: SupplySiteAccessGrantScalarFieldEnum | SupplySiteAccessGrantScalarFieldEnum[]
  }

  /**
   * SupplySiteAccessGrant findMany
   */
  export type SupplySiteAccessGrantFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupplySiteAccessGrant
     */
    select?: SupplySiteAccessGrantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SupplySiteAccessGrant
     */
    omit?: SupplySiteAccessGrantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupplySiteAccessGrantInclude<ExtArgs> | null
    /**
     * Filter, which SupplySiteAccessGrants to fetch.
     */
    where?: SupplySiteAccessGrantWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SupplySiteAccessGrants to fetch.
     */
    orderBy?: SupplySiteAccessGrantOrderByWithRelationInput | SupplySiteAccessGrantOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SupplySiteAccessGrants.
     */
    cursor?: SupplySiteAccessGrantWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SupplySiteAccessGrants from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SupplySiteAccessGrants.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SupplySiteAccessGrants.
     */
    distinct?: SupplySiteAccessGrantScalarFieldEnum | SupplySiteAccessGrantScalarFieldEnum[]
  }

  /**
   * SupplySiteAccessGrant create
   */
  export type SupplySiteAccessGrantCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupplySiteAccessGrant
     */
    select?: SupplySiteAccessGrantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SupplySiteAccessGrant
     */
    omit?: SupplySiteAccessGrantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupplySiteAccessGrantInclude<ExtArgs> | null
    /**
     * The data needed to create a SupplySiteAccessGrant.
     */
    data: XOR<SupplySiteAccessGrantCreateInput, SupplySiteAccessGrantUncheckedCreateInput>
  }

  /**
   * SupplySiteAccessGrant createMany
   */
  export type SupplySiteAccessGrantCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SupplySiteAccessGrants.
     */
    data: SupplySiteAccessGrantCreateManyInput | SupplySiteAccessGrantCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SupplySiteAccessGrant createManyAndReturn
   */
  export type SupplySiteAccessGrantCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupplySiteAccessGrant
     */
    select?: SupplySiteAccessGrantSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SupplySiteAccessGrant
     */
    omit?: SupplySiteAccessGrantOmit<ExtArgs> | null
    /**
     * The data used to create many SupplySiteAccessGrants.
     */
    data: SupplySiteAccessGrantCreateManyInput | SupplySiteAccessGrantCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupplySiteAccessGrantIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * SupplySiteAccessGrant update
   */
  export type SupplySiteAccessGrantUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupplySiteAccessGrant
     */
    select?: SupplySiteAccessGrantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SupplySiteAccessGrant
     */
    omit?: SupplySiteAccessGrantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupplySiteAccessGrantInclude<ExtArgs> | null
    /**
     * The data needed to update a SupplySiteAccessGrant.
     */
    data: XOR<SupplySiteAccessGrantUpdateInput, SupplySiteAccessGrantUncheckedUpdateInput>
    /**
     * Choose, which SupplySiteAccessGrant to update.
     */
    where: SupplySiteAccessGrantWhereUniqueInput
  }

  /**
   * SupplySiteAccessGrant updateMany
   */
  export type SupplySiteAccessGrantUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SupplySiteAccessGrants.
     */
    data: XOR<SupplySiteAccessGrantUpdateManyMutationInput, SupplySiteAccessGrantUncheckedUpdateManyInput>
    /**
     * Filter which SupplySiteAccessGrants to update
     */
    where?: SupplySiteAccessGrantWhereInput
    /**
     * Limit how many SupplySiteAccessGrants to update.
     */
    limit?: number
  }

  /**
   * SupplySiteAccessGrant updateManyAndReturn
   */
  export type SupplySiteAccessGrantUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupplySiteAccessGrant
     */
    select?: SupplySiteAccessGrantSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SupplySiteAccessGrant
     */
    omit?: SupplySiteAccessGrantOmit<ExtArgs> | null
    /**
     * The data used to update SupplySiteAccessGrants.
     */
    data: XOR<SupplySiteAccessGrantUpdateManyMutationInput, SupplySiteAccessGrantUncheckedUpdateManyInput>
    /**
     * Filter which SupplySiteAccessGrants to update
     */
    where?: SupplySiteAccessGrantWhereInput
    /**
     * Limit how many SupplySiteAccessGrants to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupplySiteAccessGrantIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * SupplySiteAccessGrant upsert
   */
  export type SupplySiteAccessGrantUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupplySiteAccessGrant
     */
    select?: SupplySiteAccessGrantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SupplySiteAccessGrant
     */
    omit?: SupplySiteAccessGrantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupplySiteAccessGrantInclude<ExtArgs> | null
    /**
     * The filter to search for the SupplySiteAccessGrant to update in case it exists.
     */
    where: SupplySiteAccessGrantWhereUniqueInput
    /**
     * In case the SupplySiteAccessGrant found by the `where` argument doesn't exist, create a new SupplySiteAccessGrant with this data.
     */
    create: XOR<SupplySiteAccessGrantCreateInput, SupplySiteAccessGrantUncheckedCreateInput>
    /**
     * In case the SupplySiteAccessGrant was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SupplySiteAccessGrantUpdateInput, SupplySiteAccessGrantUncheckedUpdateInput>
  }

  /**
   * SupplySiteAccessGrant delete
   */
  export type SupplySiteAccessGrantDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupplySiteAccessGrant
     */
    select?: SupplySiteAccessGrantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SupplySiteAccessGrant
     */
    omit?: SupplySiteAccessGrantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupplySiteAccessGrantInclude<ExtArgs> | null
    /**
     * Filter which SupplySiteAccessGrant to delete.
     */
    where: SupplySiteAccessGrantWhereUniqueInput
  }

  /**
   * SupplySiteAccessGrant deleteMany
   */
  export type SupplySiteAccessGrantDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SupplySiteAccessGrants to delete
     */
    where?: SupplySiteAccessGrantWhereInput
    /**
     * Limit how many SupplySiteAccessGrants to delete.
     */
    limit?: number
  }

  /**
   * SupplySiteAccessGrant without action
   */
  export type SupplySiteAccessGrantDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SupplySiteAccessGrant
     */
    select?: SupplySiteAccessGrantSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SupplySiteAccessGrant
     */
    omit?: SupplySiteAccessGrantOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupplySiteAccessGrantInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UserScalarFieldEnum: {
    id: 'id',
    username: 'username',
    email: 'email',
    password: 'password',
    role: 'role',
    companyId: 'companyId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const VendorScalarFieldEnum: {
    id: 'id',
    name: 'name',
    companyId: 'companyId',
    address: 'address',
    contact: 'contact',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type VendorScalarFieldEnum = (typeof VendorScalarFieldEnum)[keyof typeof VendorScalarFieldEnum]


  export const CompanyMembershipScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    companyId: 'companyId',
    revokedAt: 'revokedAt',
    createdAt: 'createdAt'
  };

  export type CompanyMembershipScalarFieldEnum = (typeof CompanyMembershipScalarFieldEnum)[keyof typeof CompanyMembershipScalarFieldEnum]


  export const SupplySiteAccessGrantScalarFieldEnum: {
    membershipId: 'membershipId',
    siteId: 'siteId',
    role: 'role',
    revokedAt: 'revokedAt',
    createdAt: 'createdAt'
  };

  export type SupplySiteAccessGrantScalarFieldEnum = (typeof SupplySiteAccessGrantScalarFieldEnum)[keyof typeof SupplySiteAccessGrantScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'UserRole'
   */
  export type EnumUserRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserRole'>
    


  /**
   * Reference to a field of type 'UserRole[]'
   */
  export type ListEnumUserRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserRole[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'SupplySiteRole'
   */
  export type EnumSupplySiteRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SupplySiteRole'>
    


  /**
   * Reference to a field of type 'SupplySiteRole[]'
   */
  export type ListEnumSupplySiteRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SupplySiteRole[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: IntFilter<"User"> | number
    username?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    password?: StringFilter<"User"> | string
    role?: EnumUserRoleFilter<"User"> | $Enums.UserRole
    companyId?: IntNullableFilter<"User"> | number | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    companyMemberships?: CompanyMembershipListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    username?: SortOrder
    email?: SortOrder
    password?: SortOrder
    role?: SortOrder
    companyId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    companyMemberships?: CompanyMembershipOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    username?: string
    email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    password?: StringFilter<"User"> | string
    role?: EnumUserRoleFilter<"User"> | $Enums.UserRole
    companyId?: IntNullableFilter<"User"> | number | null
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    companyMemberships?: CompanyMembershipListRelationFilter
  }, "id" | "username" | "email">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    username?: SortOrder
    email?: SortOrder
    password?: SortOrder
    role?: SortOrder
    companyId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _avg?: UserAvgOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
    _sum?: UserSumOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"User"> | number
    username?: StringWithAggregatesFilter<"User"> | string
    email?: StringWithAggregatesFilter<"User"> | string
    password?: StringWithAggregatesFilter<"User"> | string
    role?: EnumUserRoleWithAggregatesFilter<"User"> | $Enums.UserRole
    companyId?: IntNullableWithAggregatesFilter<"User"> | number | null
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
  }

  export type VendorWhereInput = {
    AND?: VendorWhereInput | VendorWhereInput[]
    OR?: VendorWhereInput[]
    NOT?: VendorWhereInput | VendorWhereInput[]
    id?: IntFilter<"Vendor"> | number
    name?: StringFilter<"Vendor"> | string
    companyId?: IntNullableFilter<"Vendor"> | number | null
    address?: StringNullableFilter<"Vendor"> | string | null
    contact?: StringNullableFilter<"Vendor"> | string | null
    createdAt?: DateTimeFilter<"Vendor"> | Date | string
    updatedAt?: DateTimeFilter<"Vendor"> | Date | string
  }

  export type VendorOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    companyId?: SortOrderInput | SortOrder
    address?: SortOrderInput | SortOrder
    contact?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type VendorWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: VendorWhereInput | VendorWhereInput[]
    OR?: VendorWhereInput[]
    NOT?: VendorWhereInput | VendorWhereInput[]
    name?: StringFilter<"Vendor"> | string
    companyId?: IntNullableFilter<"Vendor"> | number | null
    address?: StringNullableFilter<"Vendor"> | string | null
    contact?: StringNullableFilter<"Vendor"> | string | null
    createdAt?: DateTimeFilter<"Vendor"> | Date | string
    updatedAt?: DateTimeFilter<"Vendor"> | Date | string
  }, "id">

  export type VendorOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    companyId?: SortOrderInput | SortOrder
    address?: SortOrderInput | SortOrder
    contact?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: VendorCountOrderByAggregateInput
    _avg?: VendorAvgOrderByAggregateInput
    _max?: VendorMaxOrderByAggregateInput
    _min?: VendorMinOrderByAggregateInput
    _sum?: VendorSumOrderByAggregateInput
  }

  export type VendorScalarWhereWithAggregatesInput = {
    AND?: VendorScalarWhereWithAggregatesInput | VendorScalarWhereWithAggregatesInput[]
    OR?: VendorScalarWhereWithAggregatesInput[]
    NOT?: VendorScalarWhereWithAggregatesInput | VendorScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Vendor"> | number
    name?: StringWithAggregatesFilter<"Vendor"> | string
    companyId?: IntNullableWithAggregatesFilter<"Vendor"> | number | null
    address?: StringNullableWithAggregatesFilter<"Vendor"> | string | null
    contact?: StringNullableWithAggregatesFilter<"Vendor"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Vendor"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Vendor"> | Date | string
  }

  export type CompanyMembershipWhereInput = {
    AND?: CompanyMembershipWhereInput | CompanyMembershipWhereInput[]
    OR?: CompanyMembershipWhereInput[]
    NOT?: CompanyMembershipWhereInput | CompanyMembershipWhereInput[]
    id?: IntFilter<"CompanyMembership"> | number
    userId?: IntFilter<"CompanyMembership"> | number
    companyId?: IntFilter<"CompanyMembership"> | number
    revokedAt?: DateTimeNullableFilter<"CompanyMembership"> | Date | string | null
    createdAt?: DateTimeFilter<"CompanyMembership"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    siteGrants?: SupplySiteAccessGrantListRelationFilter
  }

  export type CompanyMembershipOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    companyId?: SortOrder
    revokedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    user?: UserOrderByWithRelationInput
    siteGrants?: SupplySiteAccessGrantOrderByRelationAggregateInput
  }

  export type CompanyMembershipWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    companyId_userId?: CompanyMembershipCompanyIdUserIdCompoundUniqueInput
    AND?: CompanyMembershipWhereInput | CompanyMembershipWhereInput[]
    OR?: CompanyMembershipWhereInput[]
    NOT?: CompanyMembershipWhereInput | CompanyMembershipWhereInput[]
    userId?: IntFilter<"CompanyMembership"> | number
    companyId?: IntFilter<"CompanyMembership"> | number
    revokedAt?: DateTimeNullableFilter<"CompanyMembership"> | Date | string | null
    createdAt?: DateTimeFilter<"CompanyMembership"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    siteGrants?: SupplySiteAccessGrantListRelationFilter
  }, "id" | "companyId_userId">

  export type CompanyMembershipOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    companyId?: SortOrder
    revokedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: CompanyMembershipCountOrderByAggregateInput
    _avg?: CompanyMembershipAvgOrderByAggregateInput
    _max?: CompanyMembershipMaxOrderByAggregateInput
    _min?: CompanyMembershipMinOrderByAggregateInput
    _sum?: CompanyMembershipSumOrderByAggregateInput
  }

  export type CompanyMembershipScalarWhereWithAggregatesInput = {
    AND?: CompanyMembershipScalarWhereWithAggregatesInput | CompanyMembershipScalarWhereWithAggregatesInput[]
    OR?: CompanyMembershipScalarWhereWithAggregatesInput[]
    NOT?: CompanyMembershipScalarWhereWithAggregatesInput | CompanyMembershipScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"CompanyMembership"> | number
    userId?: IntWithAggregatesFilter<"CompanyMembership"> | number
    companyId?: IntWithAggregatesFilter<"CompanyMembership"> | number
    revokedAt?: DateTimeNullableWithAggregatesFilter<"CompanyMembership"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"CompanyMembership"> | Date | string
  }

  export type SupplySiteAccessGrantWhereInput = {
    AND?: SupplySiteAccessGrantWhereInput | SupplySiteAccessGrantWhereInput[]
    OR?: SupplySiteAccessGrantWhereInput[]
    NOT?: SupplySiteAccessGrantWhereInput | SupplySiteAccessGrantWhereInput[]
    membershipId?: IntFilter<"SupplySiteAccessGrant"> | number
    siteId?: IntFilter<"SupplySiteAccessGrant"> | number
    role?: EnumSupplySiteRoleFilter<"SupplySiteAccessGrant"> | $Enums.SupplySiteRole
    revokedAt?: DateTimeNullableFilter<"SupplySiteAccessGrant"> | Date | string | null
    createdAt?: DateTimeFilter<"SupplySiteAccessGrant"> | Date | string
    membership?: XOR<CompanyMembershipScalarRelationFilter, CompanyMembershipWhereInput>
  }

  export type SupplySiteAccessGrantOrderByWithRelationInput = {
    membershipId?: SortOrder
    siteId?: SortOrder
    role?: SortOrder
    revokedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    membership?: CompanyMembershipOrderByWithRelationInput
  }

  export type SupplySiteAccessGrantWhereUniqueInput = Prisma.AtLeast<{
    membershipId_siteId_role?: SupplySiteAccessGrantMembershipIdSiteIdRoleCompoundUniqueInput
    AND?: SupplySiteAccessGrantWhereInput | SupplySiteAccessGrantWhereInput[]
    OR?: SupplySiteAccessGrantWhereInput[]
    NOT?: SupplySiteAccessGrantWhereInput | SupplySiteAccessGrantWhereInput[]
    membershipId?: IntFilter<"SupplySiteAccessGrant"> | number
    siteId?: IntFilter<"SupplySiteAccessGrant"> | number
    role?: EnumSupplySiteRoleFilter<"SupplySiteAccessGrant"> | $Enums.SupplySiteRole
    revokedAt?: DateTimeNullableFilter<"SupplySiteAccessGrant"> | Date | string | null
    createdAt?: DateTimeFilter<"SupplySiteAccessGrant"> | Date | string
    membership?: XOR<CompanyMembershipScalarRelationFilter, CompanyMembershipWhereInput>
  }, "membershipId_siteId_role">

  export type SupplySiteAccessGrantOrderByWithAggregationInput = {
    membershipId?: SortOrder
    siteId?: SortOrder
    role?: SortOrder
    revokedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: SupplySiteAccessGrantCountOrderByAggregateInput
    _avg?: SupplySiteAccessGrantAvgOrderByAggregateInput
    _max?: SupplySiteAccessGrantMaxOrderByAggregateInput
    _min?: SupplySiteAccessGrantMinOrderByAggregateInput
    _sum?: SupplySiteAccessGrantSumOrderByAggregateInput
  }

  export type SupplySiteAccessGrantScalarWhereWithAggregatesInput = {
    AND?: SupplySiteAccessGrantScalarWhereWithAggregatesInput | SupplySiteAccessGrantScalarWhereWithAggregatesInput[]
    OR?: SupplySiteAccessGrantScalarWhereWithAggregatesInput[]
    NOT?: SupplySiteAccessGrantScalarWhereWithAggregatesInput | SupplySiteAccessGrantScalarWhereWithAggregatesInput[]
    membershipId?: IntWithAggregatesFilter<"SupplySiteAccessGrant"> | number
    siteId?: IntWithAggregatesFilter<"SupplySiteAccessGrant"> | number
    role?: EnumSupplySiteRoleWithAggregatesFilter<"SupplySiteAccessGrant"> | $Enums.SupplySiteRole
    revokedAt?: DateTimeNullableWithAggregatesFilter<"SupplySiteAccessGrant"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"SupplySiteAccessGrant"> | Date | string
  }

  export type UserCreateInput = {
    username: string
    email: string
    password: string
    role?: $Enums.UserRole
    companyId?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    companyMemberships?: CompanyMembershipCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateInput = {
    id?: number
    username: string
    email: string
    password: string
    role?: $Enums.UserRole
    companyId?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
    companyMemberships?: CompanyMembershipUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserUpdateInput = {
    username?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    companyId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    companyMemberships?: CompanyMembershipUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    username?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    companyId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    companyMemberships?: CompanyMembershipUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateManyInput = {
    id?: number
    username: string
    email: string
    password: string
    role?: $Enums.UserRole
    companyId?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUpdateManyMutationInput = {
    username?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    companyId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    username?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    companyId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VendorCreateInput = {
    name: string
    companyId?: number | null
    address?: string | null
    contact?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type VendorUncheckedCreateInput = {
    id?: number
    name: string
    companyId?: number | null
    address?: string | null
    contact?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type VendorUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    companyId?: NullableIntFieldUpdateOperationsInput | number | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    contact?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VendorUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    companyId?: NullableIntFieldUpdateOperationsInput | number | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    contact?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VendorCreateManyInput = {
    id?: number
    name: string
    companyId?: number | null
    address?: string | null
    contact?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type VendorUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    companyId?: NullableIntFieldUpdateOperationsInput | number | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    contact?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VendorUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    companyId?: NullableIntFieldUpdateOperationsInput | number | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    contact?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CompanyMembershipCreateInput = {
    companyId: number
    revokedAt?: Date | string | null
    createdAt?: Date | string
    user: UserCreateNestedOneWithoutCompanyMembershipsInput
    siteGrants?: SupplySiteAccessGrantCreateNestedManyWithoutMembershipInput
  }

  export type CompanyMembershipUncheckedCreateInput = {
    id?: number
    userId: number
    companyId: number
    revokedAt?: Date | string | null
    createdAt?: Date | string
    siteGrants?: SupplySiteAccessGrantUncheckedCreateNestedManyWithoutMembershipInput
  }

  export type CompanyMembershipUpdateInput = {
    companyId?: IntFieldUpdateOperationsInput | number
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutCompanyMembershipsNestedInput
    siteGrants?: SupplySiteAccessGrantUpdateManyWithoutMembershipNestedInput
  }

  export type CompanyMembershipUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    companyId?: IntFieldUpdateOperationsInput | number
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    siteGrants?: SupplySiteAccessGrantUncheckedUpdateManyWithoutMembershipNestedInput
  }

  export type CompanyMembershipCreateManyInput = {
    id?: number
    userId: number
    companyId: number
    revokedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type CompanyMembershipUpdateManyMutationInput = {
    companyId?: IntFieldUpdateOperationsInput | number
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CompanyMembershipUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    companyId?: IntFieldUpdateOperationsInput | number
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SupplySiteAccessGrantCreateInput = {
    siteId: number
    role: $Enums.SupplySiteRole
    revokedAt?: Date | string | null
    createdAt?: Date | string
    membership: CompanyMembershipCreateNestedOneWithoutSiteGrantsInput
  }

  export type SupplySiteAccessGrantUncheckedCreateInput = {
    membershipId: number
    siteId: number
    role: $Enums.SupplySiteRole
    revokedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type SupplySiteAccessGrantUpdateInput = {
    siteId?: IntFieldUpdateOperationsInput | number
    role?: EnumSupplySiteRoleFieldUpdateOperationsInput | $Enums.SupplySiteRole
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    membership?: CompanyMembershipUpdateOneRequiredWithoutSiteGrantsNestedInput
  }

  export type SupplySiteAccessGrantUncheckedUpdateInput = {
    membershipId?: IntFieldUpdateOperationsInput | number
    siteId?: IntFieldUpdateOperationsInput | number
    role?: EnumSupplySiteRoleFieldUpdateOperationsInput | $Enums.SupplySiteRole
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SupplySiteAccessGrantCreateManyInput = {
    membershipId: number
    siteId: number
    role: $Enums.SupplySiteRole
    revokedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type SupplySiteAccessGrantUpdateManyMutationInput = {
    siteId?: IntFieldUpdateOperationsInput | number
    role?: EnumSupplySiteRoleFieldUpdateOperationsInput | $Enums.SupplySiteRole
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SupplySiteAccessGrantUncheckedUpdateManyInput = {
    membershipId?: IntFieldUpdateOperationsInput | number
    siteId?: IntFieldUpdateOperationsInput | number
    role?: EnumSupplySiteRoleFieldUpdateOperationsInput | $Enums.SupplySiteRole
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type EnumUserRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleFilter<$PrismaModel> | $Enums.UserRole
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type CompanyMembershipListRelationFilter = {
    every?: CompanyMembershipWhereInput
    some?: CompanyMembershipWhereInput
    none?: CompanyMembershipWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type CompanyMembershipOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    username?: SortOrder
    email?: SortOrder
    password?: SortOrder
    role?: SortOrder
    companyId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserAvgOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    username?: SortOrder
    email?: SortOrder
    password?: SortOrder
    role?: SortOrder
    companyId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    username?: SortOrder
    email?: SortOrder
    password?: SortOrder
    role?: SortOrder
    companyId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserSumOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type EnumUserRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleWithAggregatesFilter<$PrismaModel> | $Enums.UserRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumUserRoleFilter<$PrismaModel>
    _max?: NestedEnumUserRoleFilter<$PrismaModel>
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type VendorCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    companyId?: SortOrder
    address?: SortOrder
    contact?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type VendorAvgOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
  }

  export type VendorMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    companyId?: SortOrder
    address?: SortOrder
    contact?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type VendorMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    companyId?: SortOrder
    address?: SortOrder
    contact?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type VendorSumOrderByAggregateInput = {
    id?: SortOrder
    companyId?: SortOrder
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type SupplySiteAccessGrantListRelationFilter = {
    every?: SupplySiteAccessGrantWhereInput
    some?: SupplySiteAccessGrantWhereInput
    none?: SupplySiteAccessGrantWhereInput
  }

  export type SupplySiteAccessGrantOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CompanyMembershipCompanyIdUserIdCompoundUniqueInput = {
    companyId: number
    userId: number
  }

  export type CompanyMembershipCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    companyId?: SortOrder
    revokedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type CompanyMembershipAvgOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    companyId?: SortOrder
  }

  export type CompanyMembershipMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    companyId?: SortOrder
    revokedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type CompanyMembershipMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    companyId?: SortOrder
    revokedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type CompanyMembershipSumOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    companyId?: SortOrder
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type EnumSupplySiteRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.SupplySiteRole | EnumSupplySiteRoleFieldRefInput<$PrismaModel>
    in?: $Enums.SupplySiteRole[] | ListEnumSupplySiteRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.SupplySiteRole[] | ListEnumSupplySiteRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumSupplySiteRoleFilter<$PrismaModel> | $Enums.SupplySiteRole
  }

  export type CompanyMembershipScalarRelationFilter = {
    is?: CompanyMembershipWhereInput
    isNot?: CompanyMembershipWhereInput
  }

  export type SupplySiteAccessGrantMembershipIdSiteIdRoleCompoundUniqueInput = {
    membershipId: number
    siteId: number
    role: $Enums.SupplySiteRole
  }

  export type SupplySiteAccessGrantCountOrderByAggregateInput = {
    membershipId?: SortOrder
    siteId?: SortOrder
    role?: SortOrder
    revokedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type SupplySiteAccessGrantAvgOrderByAggregateInput = {
    membershipId?: SortOrder
    siteId?: SortOrder
  }

  export type SupplySiteAccessGrantMaxOrderByAggregateInput = {
    membershipId?: SortOrder
    siteId?: SortOrder
    role?: SortOrder
    revokedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type SupplySiteAccessGrantMinOrderByAggregateInput = {
    membershipId?: SortOrder
    siteId?: SortOrder
    role?: SortOrder
    revokedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type SupplySiteAccessGrantSumOrderByAggregateInput = {
    membershipId?: SortOrder
    siteId?: SortOrder
  }

  export type EnumSupplySiteRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SupplySiteRole | EnumSupplySiteRoleFieldRefInput<$PrismaModel>
    in?: $Enums.SupplySiteRole[] | ListEnumSupplySiteRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.SupplySiteRole[] | ListEnumSupplySiteRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumSupplySiteRoleWithAggregatesFilter<$PrismaModel> | $Enums.SupplySiteRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumSupplySiteRoleFilter<$PrismaModel>
    _max?: NestedEnumSupplySiteRoleFilter<$PrismaModel>
  }

  export type CompanyMembershipCreateNestedManyWithoutUserInput = {
    create?: XOR<CompanyMembershipCreateWithoutUserInput, CompanyMembershipUncheckedCreateWithoutUserInput> | CompanyMembershipCreateWithoutUserInput[] | CompanyMembershipUncheckedCreateWithoutUserInput[]
    connectOrCreate?: CompanyMembershipCreateOrConnectWithoutUserInput | CompanyMembershipCreateOrConnectWithoutUserInput[]
    createMany?: CompanyMembershipCreateManyUserInputEnvelope
    connect?: CompanyMembershipWhereUniqueInput | CompanyMembershipWhereUniqueInput[]
  }

  export type CompanyMembershipUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<CompanyMembershipCreateWithoutUserInput, CompanyMembershipUncheckedCreateWithoutUserInput> | CompanyMembershipCreateWithoutUserInput[] | CompanyMembershipUncheckedCreateWithoutUserInput[]
    connectOrCreate?: CompanyMembershipCreateOrConnectWithoutUserInput | CompanyMembershipCreateOrConnectWithoutUserInput[]
    createMany?: CompanyMembershipCreateManyUserInputEnvelope
    connect?: CompanyMembershipWhereUniqueInput | CompanyMembershipWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type EnumUserRoleFieldUpdateOperationsInput = {
    set?: $Enums.UserRole
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type CompanyMembershipUpdateManyWithoutUserNestedInput = {
    create?: XOR<CompanyMembershipCreateWithoutUserInput, CompanyMembershipUncheckedCreateWithoutUserInput> | CompanyMembershipCreateWithoutUserInput[] | CompanyMembershipUncheckedCreateWithoutUserInput[]
    connectOrCreate?: CompanyMembershipCreateOrConnectWithoutUserInput | CompanyMembershipCreateOrConnectWithoutUserInput[]
    upsert?: CompanyMembershipUpsertWithWhereUniqueWithoutUserInput | CompanyMembershipUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: CompanyMembershipCreateManyUserInputEnvelope
    set?: CompanyMembershipWhereUniqueInput | CompanyMembershipWhereUniqueInput[]
    disconnect?: CompanyMembershipWhereUniqueInput | CompanyMembershipWhereUniqueInput[]
    delete?: CompanyMembershipWhereUniqueInput | CompanyMembershipWhereUniqueInput[]
    connect?: CompanyMembershipWhereUniqueInput | CompanyMembershipWhereUniqueInput[]
    update?: CompanyMembershipUpdateWithWhereUniqueWithoutUserInput | CompanyMembershipUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: CompanyMembershipUpdateManyWithWhereWithoutUserInput | CompanyMembershipUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: CompanyMembershipScalarWhereInput | CompanyMembershipScalarWhereInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type CompanyMembershipUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<CompanyMembershipCreateWithoutUserInput, CompanyMembershipUncheckedCreateWithoutUserInput> | CompanyMembershipCreateWithoutUserInput[] | CompanyMembershipUncheckedCreateWithoutUserInput[]
    connectOrCreate?: CompanyMembershipCreateOrConnectWithoutUserInput | CompanyMembershipCreateOrConnectWithoutUserInput[]
    upsert?: CompanyMembershipUpsertWithWhereUniqueWithoutUserInput | CompanyMembershipUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: CompanyMembershipCreateManyUserInputEnvelope
    set?: CompanyMembershipWhereUniqueInput | CompanyMembershipWhereUniqueInput[]
    disconnect?: CompanyMembershipWhereUniqueInput | CompanyMembershipWhereUniqueInput[]
    delete?: CompanyMembershipWhereUniqueInput | CompanyMembershipWhereUniqueInput[]
    connect?: CompanyMembershipWhereUniqueInput | CompanyMembershipWhereUniqueInput[]
    update?: CompanyMembershipUpdateWithWhereUniqueWithoutUserInput | CompanyMembershipUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: CompanyMembershipUpdateManyWithWhereWithoutUserInput | CompanyMembershipUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: CompanyMembershipScalarWhereInput | CompanyMembershipScalarWhereInput[]
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type UserCreateNestedOneWithoutCompanyMembershipsInput = {
    create?: XOR<UserCreateWithoutCompanyMembershipsInput, UserUncheckedCreateWithoutCompanyMembershipsInput>
    connectOrCreate?: UserCreateOrConnectWithoutCompanyMembershipsInput
    connect?: UserWhereUniqueInput
  }

  export type SupplySiteAccessGrantCreateNestedManyWithoutMembershipInput = {
    create?: XOR<SupplySiteAccessGrantCreateWithoutMembershipInput, SupplySiteAccessGrantUncheckedCreateWithoutMembershipInput> | SupplySiteAccessGrantCreateWithoutMembershipInput[] | SupplySiteAccessGrantUncheckedCreateWithoutMembershipInput[]
    connectOrCreate?: SupplySiteAccessGrantCreateOrConnectWithoutMembershipInput | SupplySiteAccessGrantCreateOrConnectWithoutMembershipInput[]
    createMany?: SupplySiteAccessGrantCreateManyMembershipInputEnvelope
    connect?: SupplySiteAccessGrantWhereUniqueInput | SupplySiteAccessGrantWhereUniqueInput[]
  }

  export type SupplySiteAccessGrantUncheckedCreateNestedManyWithoutMembershipInput = {
    create?: XOR<SupplySiteAccessGrantCreateWithoutMembershipInput, SupplySiteAccessGrantUncheckedCreateWithoutMembershipInput> | SupplySiteAccessGrantCreateWithoutMembershipInput[] | SupplySiteAccessGrantUncheckedCreateWithoutMembershipInput[]
    connectOrCreate?: SupplySiteAccessGrantCreateOrConnectWithoutMembershipInput | SupplySiteAccessGrantCreateOrConnectWithoutMembershipInput[]
    createMany?: SupplySiteAccessGrantCreateManyMembershipInputEnvelope
    connect?: SupplySiteAccessGrantWhereUniqueInput | SupplySiteAccessGrantWhereUniqueInput[]
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type UserUpdateOneRequiredWithoutCompanyMembershipsNestedInput = {
    create?: XOR<UserCreateWithoutCompanyMembershipsInput, UserUncheckedCreateWithoutCompanyMembershipsInput>
    connectOrCreate?: UserCreateOrConnectWithoutCompanyMembershipsInput
    upsert?: UserUpsertWithoutCompanyMembershipsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutCompanyMembershipsInput, UserUpdateWithoutCompanyMembershipsInput>, UserUncheckedUpdateWithoutCompanyMembershipsInput>
  }

  export type SupplySiteAccessGrantUpdateManyWithoutMembershipNestedInput = {
    create?: XOR<SupplySiteAccessGrantCreateWithoutMembershipInput, SupplySiteAccessGrantUncheckedCreateWithoutMembershipInput> | SupplySiteAccessGrantCreateWithoutMembershipInput[] | SupplySiteAccessGrantUncheckedCreateWithoutMembershipInput[]
    connectOrCreate?: SupplySiteAccessGrantCreateOrConnectWithoutMembershipInput | SupplySiteAccessGrantCreateOrConnectWithoutMembershipInput[]
    upsert?: SupplySiteAccessGrantUpsertWithWhereUniqueWithoutMembershipInput | SupplySiteAccessGrantUpsertWithWhereUniqueWithoutMembershipInput[]
    createMany?: SupplySiteAccessGrantCreateManyMembershipInputEnvelope
    set?: SupplySiteAccessGrantWhereUniqueInput | SupplySiteAccessGrantWhereUniqueInput[]
    disconnect?: SupplySiteAccessGrantWhereUniqueInput | SupplySiteAccessGrantWhereUniqueInput[]
    delete?: SupplySiteAccessGrantWhereUniqueInput | SupplySiteAccessGrantWhereUniqueInput[]
    connect?: SupplySiteAccessGrantWhereUniqueInput | SupplySiteAccessGrantWhereUniqueInput[]
    update?: SupplySiteAccessGrantUpdateWithWhereUniqueWithoutMembershipInput | SupplySiteAccessGrantUpdateWithWhereUniqueWithoutMembershipInput[]
    updateMany?: SupplySiteAccessGrantUpdateManyWithWhereWithoutMembershipInput | SupplySiteAccessGrantUpdateManyWithWhereWithoutMembershipInput[]
    deleteMany?: SupplySiteAccessGrantScalarWhereInput | SupplySiteAccessGrantScalarWhereInput[]
  }

  export type SupplySiteAccessGrantUncheckedUpdateManyWithoutMembershipNestedInput = {
    create?: XOR<SupplySiteAccessGrantCreateWithoutMembershipInput, SupplySiteAccessGrantUncheckedCreateWithoutMembershipInput> | SupplySiteAccessGrantCreateWithoutMembershipInput[] | SupplySiteAccessGrantUncheckedCreateWithoutMembershipInput[]
    connectOrCreate?: SupplySiteAccessGrantCreateOrConnectWithoutMembershipInput | SupplySiteAccessGrantCreateOrConnectWithoutMembershipInput[]
    upsert?: SupplySiteAccessGrantUpsertWithWhereUniqueWithoutMembershipInput | SupplySiteAccessGrantUpsertWithWhereUniqueWithoutMembershipInput[]
    createMany?: SupplySiteAccessGrantCreateManyMembershipInputEnvelope
    set?: SupplySiteAccessGrantWhereUniqueInput | SupplySiteAccessGrantWhereUniqueInput[]
    disconnect?: SupplySiteAccessGrantWhereUniqueInput | SupplySiteAccessGrantWhereUniqueInput[]
    delete?: SupplySiteAccessGrantWhereUniqueInput | SupplySiteAccessGrantWhereUniqueInput[]
    connect?: SupplySiteAccessGrantWhereUniqueInput | SupplySiteAccessGrantWhereUniqueInput[]
    update?: SupplySiteAccessGrantUpdateWithWhereUniqueWithoutMembershipInput | SupplySiteAccessGrantUpdateWithWhereUniqueWithoutMembershipInput[]
    updateMany?: SupplySiteAccessGrantUpdateManyWithWhereWithoutMembershipInput | SupplySiteAccessGrantUpdateManyWithWhereWithoutMembershipInput[]
    deleteMany?: SupplySiteAccessGrantScalarWhereInput | SupplySiteAccessGrantScalarWhereInput[]
  }

  export type CompanyMembershipCreateNestedOneWithoutSiteGrantsInput = {
    create?: XOR<CompanyMembershipCreateWithoutSiteGrantsInput, CompanyMembershipUncheckedCreateWithoutSiteGrantsInput>
    connectOrCreate?: CompanyMembershipCreateOrConnectWithoutSiteGrantsInput
    connect?: CompanyMembershipWhereUniqueInput
  }

  export type EnumSupplySiteRoleFieldUpdateOperationsInput = {
    set?: $Enums.SupplySiteRole
  }

  export type CompanyMembershipUpdateOneRequiredWithoutSiteGrantsNestedInput = {
    create?: XOR<CompanyMembershipCreateWithoutSiteGrantsInput, CompanyMembershipUncheckedCreateWithoutSiteGrantsInput>
    connectOrCreate?: CompanyMembershipCreateOrConnectWithoutSiteGrantsInput
    upsert?: CompanyMembershipUpsertWithoutSiteGrantsInput
    connect?: CompanyMembershipWhereUniqueInput
    update?: XOR<XOR<CompanyMembershipUpdateToOneWithWhereWithoutSiteGrantsInput, CompanyMembershipUpdateWithoutSiteGrantsInput>, CompanyMembershipUncheckedUpdateWithoutSiteGrantsInput>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedEnumUserRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleFilter<$PrismaModel> | $Enums.UserRole
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedEnumUserRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleWithAggregatesFilter<$PrismaModel> | $Enums.UserRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumUserRoleFilter<$PrismaModel>
    _max?: NestedEnumUserRoleFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedEnumSupplySiteRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.SupplySiteRole | EnumSupplySiteRoleFieldRefInput<$PrismaModel>
    in?: $Enums.SupplySiteRole[] | ListEnumSupplySiteRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.SupplySiteRole[] | ListEnumSupplySiteRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumSupplySiteRoleFilter<$PrismaModel> | $Enums.SupplySiteRole
  }

  export type NestedEnumSupplySiteRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SupplySiteRole | EnumSupplySiteRoleFieldRefInput<$PrismaModel>
    in?: $Enums.SupplySiteRole[] | ListEnumSupplySiteRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.SupplySiteRole[] | ListEnumSupplySiteRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumSupplySiteRoleWithAggregatesFilter<$PrismaModel> | $Enums.SupplySiteRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumSupplySiteRoleFilter<$PrismaModel>
    _max?: NestedEnumSupplySiteRoleFilter<$PrismaModel>
  }

  export type CompanyMembershipCreateWithoutUserInput = {
    companyId: number
    revokedAt?: Date | string | null
    createdAt?: Date | string
    siteGrants?: SupplySiteAccessGrantCreateNestedManyWithoutMembershipInput
  }

  export type CompanyMembershipUncheckedCreateWithoutUserInput = {
    id?: number
    companyId: number
    revokedAt?: Date | string | null
    createdAt?: Date | string
    siteGrants?: SupplySiteAccessGrantUncheckedCreateNestedManyWithoutMembershipInput
  }

  export type CompanyMembershipCreateOrConnectWithoutUserInput = {
    where: CompanyMembershipWhereUniqueInput
    create: XOR<CompanyMembershipCreateWithoutUserInput, CompanyMembershipUncheckedCreateWithoutUserInput>
  }

  export type CompanyMembershipCreateManyUserInputEnvelope = {
    data: CompanyMembershipCreateManyUserInput | CompanyMembershipCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type CompanyMembershipUpsertWithWhereUniqueWithoutUserInput = {
    where: CompanyMembershipWhereUniqueInput
    update: XOR<CompanyMembershipUpdateWithoutUserInput, CompanyMembershipUncheckedUpdateWithoutUserInput>
    create: XOR<CompanyMembershipCreateWithoutUserInput, CompanyMembershipUncheckedCreateWithoutUserInput>
  }

  export type CompanyMembershipUpdateWithWhereUniqueWithoutUserInput = {
    where: CompanyMembershipWhereUniqueInput
    data: XOR<CompanyMembershipUpdateWithoutUserInput, CompanyMembershipUncheckedUpdateWithoutUserInput>
  }

  export type CompanyMembershipUpdateManyWithWhereWithoutUserInput = {
    where: CompanyMembershipScalarWhereInput
    data: XOR<CompanyMembershipUpdateManyMutationInput, CompanyMembershipUncheckedUpdateManyWithoutUserInput>
  }

  export type CompanyMembershipScalarWhereInput = {
    AND?: CompanyMembershipScalarWhereInput | CompanyMembershipScalarWhereInput[]
    OR?: CompanyMembershipScalarWhereInput[]
    NOT?: CompanyMembershipScalarWhereInput | CompanyMembershipScalarWhereInput[]
    id?: IntFilter<"CompanyMembership"> | number
    userId?: IntFilter<"CompanyMembership"> | number
    companyId?: IntFilter<"CompanyMembership"> | number
    revokedAt?: DateTimeNullableFilter<"CompanyMembership"> | Date | string | null
    createdAt?: DateTimeFilter<"CompanyMembership"> | Date | string
  }

  export type UserCreateWithoutCompanyMembershipsInput = {
    username: string
    email: string
    password: string
    role?: $Enums.UserRole
    companyId?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUncheckedCreateWithoutCompanyMembershipsInput = {
    id?: number
    username: string
    email: string
    password: string
    role?: $Enums.UserRole
    companyId?: number | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserCreateOrConnectWithoutCompanyMembershipsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutCompanyMembershipsInput, UserUncheckedCreateWithoutCompanyMembershipsInput>
  }

  export type SupplySiteAccessGrantCreateWithoutMembershipInput = {
    siteId: number
    role: $Enums.SupplySiteRole
    revokedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type SupplySiteAccessGrantUncheckedCreateWithoutMembershipInput = {
    siteId: number
    role: $Enums.SupplySiteRole
    revokedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type SupplySiteAccessGrantCreateOrConnectWithoutMembershipInput = {
    where: SupplySiteAccessGrantWhereUniqueInput
    create: XOR<SupplySiteAccessGrantCreateWithoutMembershipInput, SupplySiteAccessGrantUncheckedCreateWithoutMembershipInput>
  }

  export type SupplySiteAccessGrantCreateManyMembershipInputEnvelope = {
    data: SupplySiteAccessGrantCreateManyMembershipInput | SupplySiteAccessGrantCreateManyMembershipInput[]
    skipDuplicates?: boolean
  }

  export type UserUpsertWithoutCompanyMembershipsInput = {
    update: XOR<UserUpdateWithoutCompanyMembershipsInput, UserUncheckedUpdateWithoutCompanyMembershipsInput>
    create: XOR<UserCreateWithoutCompanyMembershipsInput, UserUncheckedCreateWithoutCompanyMembershipsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutCompanyMembershipsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutCompanyMembershipsInput, UserUncheckedUpdateWithoutCompanyMembershipsInput>
  }

  export type UserUpdateWithoutCompanyMembershipsInput = {
    username?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    companyId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateWithoutCompanyMembershipsInput = {
    id?: IntFieldUpdateOperationsInput | number
    username?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    companyId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SupplySiteAccessGrantUpsertWithWhereUniqueWithoutMembershipInput = {
    where: SupplySiteAccessGrantWhereUniqueInput
    update: XOR<SupplySiteAccessGrantUpdateWithoutMembershipInput, SupplySiteAccessGrantUncheckedUpdateWithoutMembershipInput>
    create: XOR<SupplySiteAccessGrantCreateWithoutMembershipInput, SupplySiteAccessGrantUncheckedCreateWithoutMembershipInput>
  }

  export type SupplySiteAccessGrantUpdateWithWhereUniqueWithoutMembershipInput = {
    where: SupplySiteAccessGrantWhereUniqueInput
    data: XOR<SupplySiteAccessGrantUpdateWithoutMembershipInput, SupplySiteAccessGrantUncheckedUpdateWithoutMembershipInput>
  }

  export type SupplySiteAccessGrantUpdateManyWithWhereWithoutMembershipInput = {
    where: SupplySiteAccessGrantScalarWhereInput
    data: XOR<SupplySiteAccessGrantUpdateManyMutationInput, SupplySiteAccessGrantUncheckedUpdateManyWithoutMembershipInput>
  }

  export type SupplySiteAccessGrantScalarWhereInput = {
    AND?: SupplySiteAccessGrantScalarWhereInput | SupplySiteAccessGrantScalarWhereInput[]
    OR?: SupplySiteAccessGrantScalarWhereInput[]
    NOT?: SupplySiteAccessGrantScalarWhereInput | SupplySiteAccessGrantScalarWhereInput[]
    membershipId?: IntFilter<"SupplySiteAccessGrant"> | number
    siteId?: IntFilter<"SupplySiteAccessGrant"> | number
    role?: EnumSupplySiteRoleFilter<"SupplySiteAccessGrant"> | $Enums.SupplySiteRole
    revokedAt?: DateTimeNullableFilter<"SupplySiteAccessGrant"> | Date | string | null
    createdAt?: DateTimeFilter<"SupplySiteAccessGrant"> | Date | string
  }

  export type CompanyMembershipCreateWithoutSiteGrantsInput = {
    companyId: number
    revokedAt?: Date | string | null
    createdAt?: Date | string
    user: UserCreateNestedOneWithoutCompanyMembershipsInput
  }

  export type CompanyMembershipUncheckedCreateWithoutSiteGrantsInput = {
    id?: number
    userId: number
    companyId: number
    revokedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type CompanyMembershipCreateOrConnectWithoutSiteGrantsInput = {
    where: CompanyMembershipWhereUniqueInput
    create: XOR<CompanyMembershipCreateWithoutSiteGrantsInput, CompanyMembershipUncheckedCreateWithoutSiteGrantsInput>
  }

  export type CompanyMembershipUpsertWithoutSiteGrantsInput = {
    update: XOR<CompanyMembershipUpdateWithoutSiteGrantsInput, CompanyMembershipUncheckedUpdateWithoutSiteGrantsInput>
    create: XOR<CompanyMembershipCreateWithoutSiteGrantsInput, CompanyMembershipUncheckedCreateWithoutSiteGrantsInput>
    where?: CompanyMembershipWhereInput
  }

  export type CompanyMembershipUpdateToOneWithWhereWithoutSiteGrantsInput = {
    where?: CompanyMembershipWhereInput
    data: XOR<CompanyMembershipUpdateWithoutSiteGrantsInput, CompanyMembershipUncheckedUpdateWithoutSiteGrantsInput>
  }

  export type CompanyMembershipUpdateWithoutSiteGrantsInput = {
    companyId?: IntFieldUpdateOperationsInput | number
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutCompanyMembershipsNestedInput
  }

  export type CompanyMembershipUncheckedUpdateWithoutSiteGrantsInput = {
    id?: IntFieldUpdateOperationsInput | number
    userId?: IntFieldUpdateOperationsInput | number
    companyId?: IntFieldUpdateOperationsInput | number
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CompanyMembershipCreateManyUserInput = {
    id?: number
    companyId: number
    revokedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type CompanyMembershipUpdateWithoutUserInput = {
    companyId?: IntFieldUpdateOperationsInput | number
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    siteGrants?: SupplySiteAccessGrantUpdateManyWithoutMembershipNestedInput
  }

  export type CompanyMembershipUncheckedUpdateWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    companyId?: IntFieldUpdateOperationsInput | number
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    siteGrants?: SupplySiteAccessGrantUncheckedUpdateManyWithoutMembershipNestedInput
  }

  export type CompanyMembershipUncheckedUpdateManyWithoutUserInput = {
    id?: IntFieldUpdateOperationsInput | number
    companyId?: IntFieldUpdateOperationsInput | number
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SupplySiteAccessGrantCreateManyMembershipInput = {
    siteId: number
    role: $Enums.SupplySiteRole
    revokedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type SupplySiteAccessGrantUpdateWithoutMembershipInput = {
    siteId?: IntFieldUpdateOperationsInput | number
    role?: EnumSupplySiteRoleFieldUpdateOperationsInput | $Enums.SupplySiteRole
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SupplySiteAccessGrantUncheckedUpdateWithoutMembershipInput = {
    siteId?: IntFieldUpdateOperationsInput | number
    role?: EnumSupplySiteRoleFieldUpdateOperationsInput | $Enums.SupplySiteRole
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SupplySiteAccessGrantUncheckedUpdateManyWithoutMembershipInput = {
    siteId?: IntFieldUpdateOperationsInput | number
    role?: EnumSupplySiteRoleFieldUpdateOperationsInput | $Enums.SupplySiteRole
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}