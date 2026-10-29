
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
 * Model Plot
 * 
 */
export type Plot = $Result.DefaultSelection<Prisma.$PlotPayload>
/**
 * Model PlotImage
 * 
 */
export type PlotImage = $Result.DefaultSelection<Prisma.$PlotImagePayload>
/**
 * Model Owner
 * 
 */
export type Owner = $Result.DefaultSelection<Prisma.$OwnerPayload>
/**
 * Model SaleInfo
 * 
 */
export type SaleInfo = $Result.DefaultSelection<Prisma.$SaleInfoPayload>
/**
 * Model Payment
 * 
 */
export type Payment = $Result.DefaultSelection<Prisma.$PaymentPayload>
/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model AuditLog
 * 
 */
export type AuditLog = $Result.DefaultSelection<Prisma.$AuditLogPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const PaymentType: {
  MEMBERSHIP: 'MEMBERSHIP',
  SURVEY: 'SURVEY',
  OTHERS: 'OTHERS',
  MEMBERSHIP_AND_SURVEY: 'MEMBERSHIP_AND_SURVEY'
};

export type PaymentType = (typeof PaymentType)[keyof typeof PaymentType]


export const UserRole: {
  ADMIN: 'ADMIN',
  STAFF: 'STAFF'
};

export type UserRole = (typeof UserRole)[keyof typeof UserRole]

}

export type PaymentType = $Enums.PaymentType

export const PaymentType: typeof $Enums.PaymentType

export type UserRole = $Enums.UserRole

export const UserRole: typeof $Enums.UserRole

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Plots
 * const plots = await prisma.plot.findMany()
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
   * // Fetch zero or more Plots
   * const plots = await prisma.plot.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.PrismaClientConstructorArgs<ClientOptions>);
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
   * `prisma.plot`: Exposes CRUD operations for the **Plot** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Plots
    * const plots = await prisma.plot.findMany()
    * ```
    */
  get plot(): Prisma.PlotDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.plotImage`: Exposes CRUD operations for the **PlotImage** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PlotImages
    * const plotImages = await prisma.plotImage.findMany()
    * ```
    */
  get plotImage(): Prisma.PlotImageDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.owner`: Exposes CRUD operations for the **Owner** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Owners
    * const owners = await prisma.owner.findMany()
    * ```
    */
  get owner(): Prisma.OwnerDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.saleInfo`: Exposes CRUD operations for the **SaleInfo** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SaleInfos
    * const saleInfos = await prisma.saleInfo.findMany()
    * ```
    */
  get saleInfo(): Prisma.SaleInfoDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.payment`: Exposes CRUD operations for the **Payment** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Payments
    * const payments = await prisma.payment.findMany()
    * ```
    */
  get payment(): Prisma.PaymentDelegate<ExtArgs, ClientOptions>;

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
   * `prisma.auditLog`: Exposes CRUD operations for the **AuditLog** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AuditLogs
    * const auditLogs = await prisma.auditLog.findMany()
    * ```
    */
  get auditLog(): Prisma.AuditLogDelegate<ExtArgs, ClientOptions>;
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
   * Prisma Client JS version: 7.10.0
   * Query Engine version: 0edf323efd1d98336f3f0a68684b56f689b900d3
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
   * Resolved type of the argument passed to the `PrismaClient` constructor.
   *
   * When called without a narrower options type (the common case), this resolves
   * to `PrismaClientOptions` directly, which produces a clear TypeScript error
   * message (`not assignable to parameter of type 'PrismaClientOptions'`) when
   * the argument is missing or incomplete. When the user supplies a narrower
   * options type (e.g. via a literal), it falls back to `Subset` to keep
   * filtering out unknown properties.
   */
  export type PrismaClientConstructorArgs<Options extends PrismaClientOptions> =
    [PrismaClientOptions] extends [Options] ? PrismaClientOptions : Subset<Options, PrismaClientOptions>;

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
      ((Without<T, U> & U) | (Without<U, T> & T)) & object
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
    Plot: 'Plot',
    PlotImage: 'PlotImage',
    Owner: 'Owner',
    SaleInfo: 'SaleInfo',
    Payment: 'Payment',
    User: 'User',
    AuditLog: 'AuditLog'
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
      modelProps: "plot" | "plotImage" | "owner" | "saleInfo" | "payment" | "user" | "auditLog"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Plot: {
        payload: Prisma.$PlotPayload<ExtArgs>
        fields: Prisma.PlotFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PlotFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlotPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PlotFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlotPayload>
          }
          findFirst: {
            args: Prisma.PlotFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlotPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PlotFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlotPayload>
          }
          findMany: {
            args: Prisma.PlotFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlotPayload>[]
          }
          create: {
            args: Prisma.PlotCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlotPayload>
          }
          createMany: {
            args: Prisma.PlotCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PlotCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlotPayload>[]
          }
          delete: {
            args: Prisma.PlotDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlotPayload>
          }
          update: {
            args: Prisma.PlotUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlotPayload>
          }
          deleteMany: {
            args: Prisma.PlotDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PlotUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PlotUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlotPayload>[]
          }
          upsert: {
            args: Prisma.PlotUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlotPayload>
          }
          aggregate: {
            args: Prisma.PlotAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePlot>
          }
          groupBy: {
            args: Prisma.PlotGroupByArgs<ExtArgs>
            result: $Utils.Optional<PlotGroupByOutputType>[]
          }
          count: {
            args: Prisma.PlotCountArgs<ExtArgs>
            result: $Utils.Optional<PlotCountAggregateOutputType> | number
          }
        }
      }
      PlotImage: {
        payload: Prisma.$PlotImagePayload<ExtArgs>
        fields: Prisma.PlotImageFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PlotImageFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlotImagePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PlotImageFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlotImagePayload>
          }
          findFirst: {
            args: Prisma.PlotImageFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlotImagePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PlotImageFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlotImagePayload>
          }
          findMany: {
            args: Prisma.PlotImageFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlotImagePayload>[]
          }
          create: {
            args: Prisma.PlotImageCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlotImagePayload>
          }
          createMany: {
            args: Prisma.PlotImageCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PlotImageCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlotImagePayload>[]
          }
          delete: {
            args: Prisma.PlotImageDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlotImagePayload>
          }
          update: {
            args: Prisma.PlotImageUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlotImagePayload>
          }
          deleteMany: {
            args: Prisma.PlotImageDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PlotImageUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PlotImageUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlotImagePayload>[]
          }
          upsert: {
            args: Prisma.PlotImageUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlotImagePayload>
          }
          aggregate: {
            args: Prisma.PlotImageAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePlotImage>
          }
          groupBy: {
            args: Prisma.PlotImageGroupByArgs<ExtArgs>
            result: $Utils.Optional<PlotImageGroupByOutputType>[]
          }
          count: {
            args: Prisma.PlotImageCountArgs<ExtArgs>
            result: $Utils.Optional<PlotImageCountAggregateOutputType> | number
          }
        }
      }
      Owner: {
        payload: Prisma.$OwnerPayload<ExtArgs>
        fields: Prisma.OwnerFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OwnerFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OwnerPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OwnerFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OwnerPayload>
          }
          findFirst: {
            args: Prisma.OwnerFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OwnerPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OwnerFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OwnerPayload>
          }
          findMany: {
            args: Prisma.OwnerFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OwnerPayload>[]
          }
          create: {
            args: Prisma.OwnerCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OwnerPayload>
          }
          createMany: {
            args: Prisma.OwnerCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.OwnerCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OwnerPayload>[]
          }
          delete: {
            args: Prisma.OwnerDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OwnerPayload>
          }
          update: {
            args: Prisma.OwnerUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OwnerPayload>
          }
          deleteMany: {
            args: Prisma.OwnerDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OwnerUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.OwnerUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OwnerPayload>[]
          }
          upsert: {
            args: Prisma.OwnerUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OwnerPayload>
          }
          aggregate: {
            args: Prisma.OwnerAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOwner>
          }
          groupBy: {
            args: Prisma.OwnerGroupByArgs<ExtArgs>
            result: $Utils.Optional<OwnerGroupByOutputType>[]
          }
          count: {
            args: Prisma.OwnerCountArgs<ExtArgs>
            result: $Utils.Optional<OwnerCountAggregateOutputType> | number
          }
        }
      }
      SaleInfo: {
        payload: Prisma.$SaleInfoPayload<ExtArgs>
        fields: Prisma.SaleInfoFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SaleInfoFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SaleInfoPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SaleInfoFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SaleInfoPayload>
          }
          findFirst: {
            args: Prisma.SaleInfoFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SaleInfoPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SaleInfoFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SaleInfoPayload>
          }
          findMany: {
            args: Prisma.SaleInfoFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SaleInfoPayload>[]
          }
          create: {
            args: Prisma.SaleInfoCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SaleInfoPayload>
          }
          createMany: {
            args: Prisma.SaleInfoCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SaleInfoCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SaleInfoPayload>[]
          }
          delete: {
            args: Prisma.SaleInfoDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SaleInfoPayload>
          }
          update: {
            args: Prisma.SaleInfoUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SaleInfoPayload>
          }
          deleteMany: {
            args: Prisma.SaleInfoDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SaleInfoUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SaleInfoUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SaleInfoPayload>[]
          }
          upsert: {
            args: Prisma.SaleInfoUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SaleInfoPayload>
          }
          aggregate: {
            args: Prisma.SaleInfoAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSaleInfo>
          }
          groupBy: {
            args: Prisma.SaleInfoGroupByArgs<ExtArgs>
            result: $Utils.Optional<SaleInfoGroupByOutputType>[]
          }
          count: {
            args: Prisma.SaleInfoCountArgs<ExtArgs>
            result: $Utils.Optional<SaleInfoCountAggregateOutputType> | number
          }
        }
      }
      Payment: {
        payload: Prisma.$PaymentPayload<ExtArgs>
        fields: Prisma.PaymentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PaymentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PaymentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload>
          }
          findFirst: {
            args: Prisma.PaymentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PaymentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload>
          }
          findMany: {
            args: Prisma.PaymentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload>[]
          }
          create: {
            args: Prisma.PaymentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload>
          }
          createMany: {
            args: Prisma.PaymentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PaymentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload>[]
          }
          delete: {
            args: Prisma.PaymentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload>
          }
          update: {
            args: Prisma.PaymentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload>
          }
          deleteMany: {
            args: Prisma.PaymentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PaymentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PaymentUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload>[]
          }
          upsert: {
            args: Prisma.PaymentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PaymentPayload>
          }
          aggregate: {
            args: Prisma.PaymentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePayment>
          }
          groupBy: {
            args: Prisma.PaymentGroupByArgs<ExtArgs>
            result: $Utils.Optional<PaymentGroupByOutputType>[]
          }
          count: {
            args: Prisma.PaymentCountArgs<ExtArgs>
            result: $Utils.Optional<PaymentCountAggregateOutputType> | number
          }
        }
      }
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
      AuditLog: {
        payload: Prisma.$AuditLogPayload<ExtArgs>
        fields: Prisma.AuditLogFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AuditLogFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AuditLogFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          findFirst: {
            args: Prisma.AuditLogFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AuditLogFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          findMany: {
            args: Prisma.AuditLogFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>[]
          }
          create: {
            args: Prisma.AuditLogCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          createMany: {
            args: Prisma.AuditLogCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AuditLogCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>[]
          }
          delete: {
            args: Prisma.AuditLogDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          update: {
            args: Prisma.AuditLogUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          deleteMany: {
            args: Prisma.AuditLogDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AuditLogUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AuditLogUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>[]
          }
          upsert: {
            args: Prisma.AuditLogUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          aggregate: {
            args: Prisma.AuditLogAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAuditLog>
          }
          groupBy: {
            args: Prisma.AuditLogGroupByArgs<ExtArgs>
            result: $Utils.Optional<AuditLogGroupByOutputType>[]
          }
          count: {
            args: Prisma.AuditLogCountArgs<ExtArgs>
            result: $Utils.Optional<AuditLogCountAggregateOutputType> | number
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
     * A driver adapter that PrismaClient uses to connect to your database, such as the ones provided by `@prisma/adapter-pg`, `@prisma/adapter-libsql`, `@prisma/adapter-planetscale`, etc.
     * 
     * A driver adapter is **required** unless you connect to your database through Prisma Accelerate (in which case use `accelerateUrl` instead).
     * 
     * Learn more: https://pris.ly/d/driver-adapters
     * 
     * @example
     * ```ts
     * import { PrismaPg } from '@prisma/adapter-pg'
     * import { PrismaClient } from './generated/prisma/client'
     * 
     * const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
     * const prisma = new PrismaClient({ adapter })
     * ```
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * The Prisma Accelerate connection URL. Use this option to connect to your database through Prisma Accelerate instead of using a driver adapter to connect directly.
     * 
     * Learn more: https://pris.ly/d/accelerate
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
    plot?: PlotOmit
    plotImage?: PlotImageOmit
    owner?: OwnerOmit
    saleInfo?: SaleInfoOmit
    payment?: PaymentOmit
    user?: UserOmit
    auditLog?: AuditLogOmit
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
   * Count Type PlotCountOutputType
   */

  export type PlotCountOutputType = {
    payments: number
    images: number
    auditLogs: number
  }

  export type PlotCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    payments?: boolean | PlotCountOutputTypeCountPaymentsArgs
    images?: boolean | PlotCountOutputTypeCountImagesArgs
    auditLogs?: boolean | PlotCountOutputTypeCountAuditLogsArgs
  }

  // Custom InputTypes
  /**
   * PlotCountOutputType without action
   */
  export type PlotCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlotCountOutputType
     */
    select?: PlotCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * PlotCountOutputType without action
   */
  export type PlotCountOutputTypeCountPaymentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PaymentWhereInput
  }

  /**
   * PlotCountOutputType without action
   */
  export type PlotCountOutputTypeCountImagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PlotImageWhereInput
  }

  /**
   * PlotCountOutputType without action
   */
  export type PlotCountOutputTypeCountAuditLogsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AuditLogWhereInput
  }


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    auditLogs: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    auditLogs?: boolean | UserCountOutputTypeCountAuditLogsArgs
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
  export type UserCountOutputTypeCountAuditLogsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AuditLogWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Plot
   */

  export type AggregatePlot = {
    _count: PlotCountAggregateOutputType | null
    _min: PlotMinAggregateOutputType | null
    _max: PlotMaxAggregateOutputType | null
  }

  export type PlotMinAggregateOutputType = {
    id: string | null
    serialNumber: string | null
    plotNumber: string | null
    plotArea: string | null
    surveyNumber: string | null
    venture: string | null
    plotStatus: string | null
    lrsStatus: string | null
    fencingStatus: string | null
    digitalSurvey: string | null
    description: string | null
    remarks: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type PlotMaxAggregateOutputType = {
    id: string | null
    serialNumber: string | null
    plotNumber: string | null
    plotArea: string | null
    surveyNumber: string | null
    venture: string | null
    plotStatus: string | null
    lrsStatus: string | null
    fencingStatus: string | null
    digitalSurvey: string | null
    description: string | null
    remarks: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type PlotCountAggregateOutputType = {
    id: number
    serialNumber: number
    plotNumber: number
    plotArea: number
    surveyNumber: number
    venture: number
    plotStatus: number
    lrsStatus: number
    fencingStatus: number
    digitalSurvey: number
    description: number
    remarks: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type PlotMinAggregateInputType = {
    id?: true
    serialNumber?: true
    plotNumber?: true
    plotArea?: true
    surveyNumber?: true
    venture?: true
    plotStatus?: true
    lrsStatus?: true
    fencingStatus?: true
    digitalSurvey?: true
    description?: true
    remarks?: true
    createdAt?: true
    updatedAt?: true
  }

  export type PlotMaxAggregateInputType = {
    id?: true
    serialNumber?: true
    plotNumber?: true
    plotArea?: true
    surveyNumber?: true
    venture?: true
    plotStatus?: true
    lrsStatus?: true
    fencingStatus?: true
    digitalSurvey?: true
    description?: true
    remarks?: true
    createdAt?: true
    updatedAt?: true
  }

  export type PlotCountAggregateInputType = {
    id?: true
    serialNumber?: true
    plotNumber?: true
    plotArea?: true
    surveyNumber?: true
    venture?: true
    plotStatus?: true
    lrsStatus?: true
    fencingStatus?: true
    digitalSurvey?: true
    description?: true
    remarks?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type PlotAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Plot to aggregate.
     */
    where?: PlotWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Plots to fetch.
     */
    orderBy?: PlotOrderByWithRelationInput | PlotOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PlotWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Plots from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Plots.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Plots
    **/
    _count?: true | PlotCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PlotMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PlotMaxAggregateInputType
  }

  export type GetPlotAggregateType<T extends PlotAggregateArgs> = {
        [P in keyof T & keyof AggregatePlot]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePlot[P]>
      : GetScalarType<T[P], AggregatePlot[P]>
  }




  export type PlotGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PlotWhereInput
    orderBy?: PlotOrderByWithAggregationInput | PlotOrderByWithAggregationInput[]
    by: PlotScalarFieldEnum[] | PlotScalarFieldEnum
    having?: PlotScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PlotCountAggregateInputType | true
    _min?: PlotMinAggregateInputType
    _max?: PlotMaxAggregateInputType
  }

  export type PlotGroupByOutputType = {
    id: string
    serialNumber: string
    plotNumber: string
    plotArea: string | null
    surveyNumber: string | null
    venture: string | null
    plotStatus: string | null
    lrsStatus: string | null
    fencingStatus: string | null
    digitalSurvey: string | null
    description: string | null
    remarks: string | null
    createdAt: Date
    updatedAt: Date
    _count: PlotCountAggregateOutputType | null
    _min: PlotMinAggregateOutputType | null
    _max: PlotMaxAggregateOutputType | null
  }

  type GetPlotGroupByPayload<T extends PlotGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PlotGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PlotGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PlotGroupByOutputType[P]>
            : GetScalarType<T[P], PlotGroupByOutputType[P]>
        }
      >
    >


  export type PlotSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    serialNumber?: boolean
    plotNumber?: boolean
    plotArea?: boolean
    surveyNumber?: boolean
    venture?: boolean
    plotStatus?: boolean
    lrsStatus?: boolean
    fencingStatus?: boolean
    digitalSurvey?: boolean
    description?: boolean
    remarks?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    owner?: boolean | Plot$ownerArgs<ExtArgs>
    saleInfo?: boolean | Plot$saleInfoArgs<ExtArgs>
    payments?: boolean | Plot$paymentsArgs<ExtArgs>
    images?: boolean | Plot$imagesArgs<ExtArgs>
    auditLogs?: boolean | Plot$auditLogsArgs<ExtArgs>
    _count?: boolean | PlotCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["plot"]>

  export type PlotSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    serialNumber?: boolean
    plotNumber?: boolean
    plotArea?: boolean
    surveyNumber?: boolean
    venture?: boolean
    plotStatus?: boolean
    lrsStatus?: boolean
    fencingStatus?: boolean
    digitalSurvey?: boolean
    description?: boolean
    remarks?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["plot"]>

  export type PlotSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    serialNumber?: boolean
    plotNumber?: boolean
    plotArea?: boolean
    surveyNumber?: boolean
    venture?: boolean
    plotStatus?: boolean
    lrsStatus?: boolean
    fencingStatus?: boolean
    digitalSurvey?: boolean
    description?: boolean
    remarks?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["plot"]>

  export type PlotSelectScalar = {
    id?: boolean
    serialNumber?: boolean
    plotNumber?: boolean
    plotArea?: boolean
    surveyNumber?: boolean
    venture?: boolean
    plotStatus?: boolean
    lrsStatus?: boolean
    fencingStatus?: boolean
    digitalSurvey?: boolean
    description?: boolean
    remarks?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type PlotOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "serialNumber" | "plotNumber" | "plotArea" | "surveyNumber" | "venture" | "plotStatus" | "lrsStatus" | "fencingStatus" | "digitalSurvey" | "description" | "remarks" | "createdAt" | "updatedAt", ExtArgs["result"]["plot"]>
  export type PlotInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    owner?: boolean | Plot$ownerArgs<ExtArgs>
    saleInfo?: boolean | Plot$saleInfoArgs<ExtArgs>
    payments?: boolean | Plot$paymentsArgs<ExtArgs>
    images?: boolean | Plot$imagesArgs<ExtArgs>
    auditLogs?: boolean | Plot$auditLogsArgs<ExtArgs>
    _count?: boolean | PlotCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type PlotIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type PlotIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $PlotPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Plot"
    objects: {
      owner: Prisma.$OwnerPayload<ExtArgs> | null
      saleInfo: Prisma.$SaleInfoPayload<ExtArgs> | null
      payments: Prisma.$PaymentPayload<ExtArgs>[]
      images: Prisma.$PlotImagePayload<ExtArgs>[]
      auditLogs: Prisma.$AuditLogPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      serialNumber: string
      plotNumber: string
      plotArea: string | null
      surveyNumber: string | null
      venture: string | null
      plotStatus: string | null
      lrsStatus: string | null
      fencingStatus: string | null
      digitalSurvey: string | null
      description: string | null
      remarks: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["plot"]>
    composites: {}
  }

  type PlotGetPayload<S extends boolean | null | undefined | PlotDefaultArgs> = $Result.GetResult<Prisma.$PlotPayload, S>

  type PlotCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PlotFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PlotCountAggregateInputType | true
    }

  export interface PlotDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Plot'], meta: { name: 'Plot' } }
    /**
     * Find zero or one Plot that matches the filter.
     * @param {PlotFindUniqueArgs} args - Arguments to find a Plot
     * @example
     * // Get one Plot
     * const plot = await prisma.plot.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PlotFindUniqueArgs>(args: SelectSubset<T, PlotFindUniqueArgs<ExtArgs>>): Prisma__PlotClient<$Result.GetResult<Prisma.$PlotPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Plot that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PlotFindUniqueOrThrowArgs} args - Arguments to find a Plot
     * @example
     * // Get one Plot
     * const plot = await prisma.plot.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PlotFindUniqueOrThrowArgs>(args: SelectSubset<T, PlotFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PlotClient<$Result.GetResult<Prisma.$PlotPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Plot that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlotFindFirstArgs} args - Arguments to find a Plot
     * @example
     * // Get one Plot
     * const plot = await prisma.plot.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PlotFindFirstArgs>(args?: SelectSubset<T, PlotFindFirstArgs<ExtArgs>>): Prisma__PlotClient<$Result.GetResult<Prisma.$PlotPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Plot that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlotFindFirstOrThrowArgs} args - Arguments to find a Plot
     * @example
     * // Get one Plot
     * const plot = await prisma.plot.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PlotFindFirstOrThrowArgs>(args?: SelectSubset<T, PlotFindFirstOrThrowArgs<ExtArgs>>): Prisma__PlotClient<$Result.GetResult<Prisma.$PlotPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Plots that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlotFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Plots
     * const plots = await prisma.plot.findMany()
     * 
     * // Get first 10 Plots
     * const plots = await prisma.plot.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const plotWithIdOnly = await prisma.plot.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PlotFindManyArgs>(args?: SelectSubset<T, PlotFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PlotPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Plot.
     * @param {PlotCreateArgs} args - Arguments to create a Plot.
     * @example
     * // Create one Plot
     * const Plot = await prisma.plot.create({
     *   data: {
     *     // ... data to create a Plot
     *   }
     * })
     * 
     */
    create<T extends PlotCreateArgs>(args: SelectSubset<T, PlotCreateArgs<ExtArgs>>): Prisma__PlotClient<$Result.GetResult<Prisma.$PlotPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Plots.
     * @param {PlotCreateManyArgs} args - Arguments to create many Plots.
     * @example
     * // Create many Plots
     * const plot = await prisma.plot.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PlotCreateManyArgs>(args?: SelectSubset<T, PlotCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Plots and returns the data saved in the database.
     * @param {PlotCreateManyAndReturnArgs} args - Arguments to create many Plots.
     * @example
     * // Create many Plots
     * const plot = await prisma.plot.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Plots and only return the `id`
     * const plotWithIdOnly = await prisma.plot.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PlotCreateManyAndReturnArgs>(args?: SelectSubset<T, PlotCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PlotPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Plot.
     * @param {PlotDeleteArgs} args - Arguments to delete one Plot.
     * @example
     * // Delete one Plot
     * const Plot = await prisma.plot.delete({
     *   where: {
     *     // ... filter to delete one Plot
     *   }
     * })
     * 
     */
    delete<T extends PlotDeleteArgs>(args: SelectSubset<T, PlotDeleteArgs<ExtArgs>>): Prisma__PlotClient<$Result.GetResult<Prisma.$PlotPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Plot.
     * @param {PlotUpdateArgs} args - Arguments to update one Plot.
     * @example
     * // Update one Plot
     * const plot = await prisma.plot.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PlotUpdateArgs>(args: SelectSubset<T, PlotUpdateArgs<ExtArgs>>): Prisma__PlotClient<$Result.GetResult<Prisma.$PlotPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Plots.
     * @param {PlotDeleteManyArgs} args - Arguments to filter Plots to delete.
     * @example
     * // Delete a few Plots
     * const { count } = await prisma.plot.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PlotDeleteManyArgs>(args?: SelectSubset<T, PlotDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Plots.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlotUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Plots
     * const plot = await prisma.plot.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PlotUpdateManyArgs>(args: SelectSubset<T, PlotUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Plots and returns the data updated in the database.
     * @param {PlotUpdateManyAndReturnArgs} args - Arguments to update many Plots.
     * @example
     * // Update many Plots
     * const plot = await prisma.plot.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Plots and only return the `id`
     * const plotWithIdOnly = await prisma.plot.updateManyAndReturn({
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
    updateManyAndReturn<T extends PlotUpdateManyAndReturnArgs>(args: SelectSubset<T, PlotUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PlotPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Plot.
     * @param {PlotUpsertArgs} args - Arguments to update or create a Plot.
     * @example
     * // Update or create a Plot
     * const plot = await prisma.plot.upsert({
     *   create: {
     *     // ... data to create a Plot
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Plot we want to update
     *   }
     * })
     */
    upsert<T extends PlotUpsertArgs>(args: SelectSubset<T, PlotUpsertArgs<ExtArgs>>): Prisma__PlotClient<$Result.GetResult<Prisma.$PlotPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Plots.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlotCountArgs} args - Arguments to filter Plots to count.
     * @example
     * // Count the number of Plots
     * const count = await prisma.plot.count({
     *   where: {
     *     // ... the filter for the Plots we want to count
     *   }
     * })
    **/
    count<T extends PlotCountArgs>(
      args?: Subset<T, PlotCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PlotCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Plot.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlotAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends PlotAggregateArgs>(args: Subset<T, PlotAggregateArgs>): Prisma.PrismaPromise<GetPlotAggregateType<T>>

    /**
     * Group by Plot.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlotGroupByArgs} args - Group by arguments.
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
      T extends PlotGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PlotGroupByArgs['orderBy'] }
        : { orderBy?: PlotGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, PlotGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPlotGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Plot model
   */
  readonly fields: PlotFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Plot.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PlotClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    owner<T extends Plot$ownerArgs<ExtArgs> = {}>(args?: Subset<T, Plot$ownerArgs<ExtArgs>>): Prisma__OwnerClient<$Result.GetResult<Prisma.$OwnerPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    saleInfo<T extends Plot$saleInfoArgs<ExtArgs> = {}>(args?: Subset<T, Plot$saleInfoArgs<ExtArgs>>): Prisma__SaleInfoClient<$Result.GetResult<Prisma.$SaleInfoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    payments<T extends Plot$paymentsArgs<ExtArgs> = {}>(args?: Subset<T, Plot$paymentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    images<T extends Plot$imagesArgs<ExtArgs> = {}>(args?: Subset<T, Plot$imagesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PlotImagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    auditLogs<T extends Plot$auditLogsArgs<ExtArgs> = {}>(args?: Subset<T, Plot$auditLogsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
   * Fields of the Plot model
   */
  interface PlotFieldRefs {
    readonly id: FieldRef<"Plot", 'String'>
    readonly serialNumber: FieldRef<"Plot", 'String'>
    readonly plotNumber: FieldRef<"Plot", 'String'>
    readonly plotArea: FieldRef<"Plot", 'String'>
    readonly surveyNumber: FieldRef<"Plot", 'String'>
    readonly venture: FieldRef<"Plot", 'String'>
    readonly plotStatus: FieldRef<"Plot", 'String'>
    readonly lrsStatus: FieldRef<"Plot", 'String'>
    readonly fencingStatus: FieldRef<"Plot", 'String'>
    readonly digitalSurvey: FieldRef<"Plot", 'String'>
    readonly description: FieldRef<"Plot", 'String'>
    readonly remarks: FieldRef<"Plot", 'String'>
    readonly createdAt: FieldRef<"Plot", 'DateTime'>
    readonly updatedAt: FieldRef<"Plot", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Plot findUnique
   */
  export type PlotFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plot
     */
    select?: PlotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plot
     */
    omit?: PlotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlotInclude<ExtArgs> | null
    /**
     * Filter, which Plot to fetch.
     */
    where: PlotWhereUniqueInput
  }

  /**
   * Plot findUniqueOrThrow
   */
  export type PlotFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plot
     */
    select?: PlotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plot
     */
    omit?: PlotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlotInclude<ExtArgs> | null
    /**
     * Filter, which Plot to fetch.
     */
    where: PlotWhereUniqueInput
  }

  /**
   * Plot findFirst
   */
  export type PlotFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plot
     */
    select?: PlotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plot
     */
    omit?: PlotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlotInclude<ExtArgs> | null
    /**
     * Filter, which Plot to fetch.
     */
    where?: PlotWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Plots to fetch.
     */
    orderBy?: PlotOrderByWithRelationInput | PlotOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Plots.
     */
    cursor?: PlotWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Plots from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Plots.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Plots.
     */
    distinct?: PlotScalarFieldEnum | PlotScalarFieldEnum[]
  }

  /**
   * Plot findFirstOrThrow
   */
  export type PlotFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plot
     */
    select?: PlotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plot
     */
    omit?: PlotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlotInclude<ExtArgs> | null
    /**
     * Filter, which Plot to fetch.
     */
    where?: PlotWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Plots to fetch.
     */
    orderBy?: PlotOrderByWithRelationInput | PlotOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Plots.
     */
    cursor?: PlotWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Plots from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Plots.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Plots.
     */
    distinct?: PlotScalarFieldEnum | PlotScalarFieldEnum[]
  }

  /**
   * Plot findMany
   */
  export type PlotFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plot
     */
    select?: PlotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plot
     */
    omit?: PlotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlotInclude<ExtArgs> | null
    /**
     * Filter, which Plots to fetch.
     */
    where?: PlotWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Plots to fetch.
     */
    orderBy?: PlotOrderByWithRelationInput | PlotOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Plots.
     */
    cursor?: PlotWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Plots from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Plots.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Plots.
     */
    distinct?: PlotScalarFieldEnum | PlotScalarFieldEnum[]
  }

  /**
   * Plot create
   */
  export type PlotCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plot
     */
    select?: PlotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plot
     */
    omit?: PlotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlotInclude<ExtArgs> | null
    /**
     * The data needed to create a Plot.
     */
    data: XOR<PlotCreateInput, PlotUncheckedCreateInput>
  }

  /**
   * Plot createMany
   */
  export type PlotCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Plots.
     */
    data: PlotCreateManyInput | PlotCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Plot createManyAndReturn
   */
  export type PlotCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plot
     */
    select?: PlotSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Plot
     */
    omit?: PlotOmit<ExtArgs> | null
    /**
     * The data used to create many Plots.
     */
    data: PlotCreateManyInput | PlotCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Plot update
   */
  export type PlotUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plot
     */
    select?: PlotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plot
     */
    omit?: PlotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlotInclude<ExtArgs> | null
    /**
     * The data needed to update a Plot.
     */
    data: XOR<PlotUpdateInput, PlotUncheckedUpdateInput>
    /**
     * Choose, which Plot to update.
     */
    where: PlotWhereUniqueInput
  }

  /**
   * Plot updateMany
   */
  export type PlotUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Plots.
     */
    data: XOR<PlotUpdateManyMutationInput, PlotUncheckedUpdateManyInput>
    /**
     * Filter which Plots to update
     */
    where?: PlotWhereInput
    /**
     * Limit how many Plots to update.
     */
    limit?: number
  }

  /**
   * Plot updateManyAndReturn
   */
  export type PlotUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plot
     */
    select?: PlotSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Plot
     */
    omit?: PlotOmit<ExtArgs> | null
    /**
     * The data used to update Plots.
     */
    data: XOR<PlotUpdateManyMutationInput, PlotUncheckedUpdateManyInput>
    /**
     * Filter which Plots to update
     */
    where?: PlotWhereInput
    /**
     * Limit how many Plots to update.
     */
    limit?: number
  }

  /**
   * Plot upsert
   */
  export type PlotUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plot
     */
    select?: PlotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plot
     */
    omit?: PlotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlotInclude<ExtArgs> | null
    /**
     * The filter to search for the Plot to update in case it exists.
     */
    where: PlotWhereUniqueInput
    /**
     * In case the Plot found by the `where` argument doesn't exist, create a new Plot with this data.
     */
    create: XOR<PlotCreateInput, PlotUncheckedCreateInput>
    /**
     * In case the Plot was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PlotUpdateInput, PlotUncheckedUpdateInput>
  }

  /**
   * Plot delete
   */
  export type PlotDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plot
     */
    select?: PlotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plot
     */
    omit?: PlotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlotInclude<ExtArgs> | null
    /**
     * Filter which Plot to delete.
     */
    where: PlotWhereUniqueInput
  }

  /**
   * Plot deleteMany
   */
  export type PlotDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Plots to delete
     */
    where?: PlotWhereInput
    /**
     * Limit how many Plots to delete.
     */
    limit?: number
  }

  /**
   * Plot.owner
   */
  export type Plot$ownerArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Owner
     */
    select?: OwnerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Owner
     */
    omit?: OwnerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OwnerInclude<ExtArgs> | null
    where?: OwnerWhereInput
  }

  /**
   * Plot.saleInfo
   */
  export type Plot$saleInfoArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SaleInfo
     */
    select?: SaleInfoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SaleInfo
     */
    omit?: SaleInfoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SaleInfoInclude<ExtArgs> | null
    where?: SaleInfoWhereInput
  }

  /**
   * Plot.payments
   */
  export type Plot$paymentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Payment
     */
    omit?: PaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
    where?: PaymentWhereInput
    orderBy?: PaymentOrderByWithRelationInput | PaymentOrderByWithRelationInput[]
    cursor?: PaymentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PaymentScalarFieldEnum | PaymentScalarFieldEnum[]
  }

  /**
   * Plot.images
   */
  export type Plot$imagesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlotImage
     */
    select?: PlotImageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlotImage
     */
    omit?: PlotImageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlotImageInclude<ExtArgs> | null
    where?: PlotImageWhereInput
    orderBy?: PlotImageOrderByWithRelationInput | PlotImageOrderByWithRelationInput[]
    cursor?: PlotImageWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PlotImageScalarFieldEnum | PlotImageScalarFieldEnum[]
  }

  /**
   * Plot.auditLogs
   */
  export type Plot$auditLogsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    where?: AuditLogWhereInput
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    cursor?: AuditLogWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AuditLogScalarFieldEnum | AuditLogScalarFieldEnum[]
  }

  /**
   * Plot without action
   */
  export type PlotDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plot
     */
    select?: PlotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plot
     */
    omit?: PlotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlotInclude<ExtArgs> | null
  }


  /**
   * Model PlotImage
   */

  export type AggregatePlotImage = {
    _count: PlotImageCountAggregateOutputType | null
    _avg: PlotImageAvgAggregateOutputType | null
    _sum: PlotImageSumAggregateOutputType | null
    _min: PlotImageMinAggregateOutputType | null
    _max: PlotImageMaxAggregateOutputType | null
  }

  export type PlotImageAvgAggregateOutputType = {
    fileSize: number | null
  }

  export type PlotImageSumAggregateOutputType = {
    fileSize: number | null
  }

  export type PlotImageMinAggregateOutputType = {
    id: string | null
    plotId: string | null
    fileName: string | null
    mimeType: string | null
    data: Bytes | null
    fileSize: number | null
    createdAt: Date | null
  }

  export type PlotImageMaxAggregateOutputType = {
    id: string | null
    plotId: string | null
    fileName: string | null
    mimeType: string | null
    data: Bytes | null
    fileSize: number | null
    createdAt: Date | null
  }

  export type PlotImageCountAggregateOutputType = {
    id: number
    plotId: number
    fileName: number
    mimeType: number
    data: number
    fileSize: number
    createdAt: number
    _all: number
  }


  export type PlotImageAvgAggregateInputType = {
    fileSize?: true
  }

  export type PlotImageSumAggregateInputType = {
    fileSize?: true
  }

  export type PlotImageMinAggregateInputType = {
    id?: true
    plotId?: true
    fileName?: true
    mimeType?: true
    data?: true
    fileSize?: true
    createdAt?: true
  }

  export type PlotImageMaxAggregateInputType = {
    id?: true
    plotId?: true
    fileName?: true
    mimeType?: true
    data?: true
    fileSize?: true
    createdAt?: true
  }

  export type PlotImageCountAggregateInputType = {
    id?: true
    plotId?: true
    fileName?: true
    mimeType?: true
    data?: true
    fileSize?: true
    createdAt?: true
    _all?: true
  }

  export type PlotImageAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PlotImage to aggregate.
     */
    where?: PlotImageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PlotImages to fetch.
     */
    orderBy?: PlotImageOrderByWithRelationInput | PlotImageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PlotImageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PlotImages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PlotImages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PlotImages
    **/
    _count?: true | PlotImageCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PlotImageAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PlotImageSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PlotImageMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PlotImageMaxAggregateInputType
  }

  export type GetPlotImageAggregateType<T extends PlotImageAggregateArgs> = {
        [P in keyof T & keyof AggregatePlotImage]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePlotImage[P]>
      : GetScalarType<T[P], AggregatePlotImage[P]>
  }




  export type PlotImageGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PlotImageWhereInput
    orderBy?: PlotImageOrderByWithAggregationInput | PlotImageOrderByWithAggregationInput[]
    by: PlotImageScalarFieldEnum[] | PlotImageScalarFieldEnum
    having?: PlotImageScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PlotImageCountAggregateInputType | true
    _avg?: PlotImageAvgAggregateInputType
    _sum?: PlotImageSumAggregateInputType
    _min?: PlotImageMinAggregateInputType
    _max?: PlotImageMaxAggregateInputType
  }

  export type PlotImageGroupByOutputType = {
    id: string
    plotId: string
    fileName: string
    mimeType: string
    data: Bytes
    fileSize: number
    createdAt: Date
    _count: PlotImageCountAggregateOutputType | null
    _avg: PlotImageAvgAggregateOutputType | null
    _sum: PlotImageSumAggregateOutputType | null
    _min: PlotImageMinAggregateOutputType | null
    _max: PlotImageMaxAggregateOutputType | null
  }

  type GetPlotImageGroupByPayload<T extends PlotImageGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PlotImageGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PlotImageGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PlotImageGroupByOutputType[P]>
            : GetScalarType<T[P], PlotImageGroupByOutputType[P]>
        }
      >
    >


  export type PlotImageSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    plotId?: boolean
    fileName?: boolean
    mimeType?: boolean
    data?: boolean
    fileSize?: boolean
    createdAt?: boolean
    plot?: boolean | PlotDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["plotImage"]>

  export type PlotImageSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    plotId?: boolean
    fileName?: boolean
    mimeType?: boolean
    data?: boolean
    fileSize?: boolean
    createdAt?: boolean
    plot?: boolean | PlotDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["plotImage"]>

  export type PlotImageSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    plotId?: boolean
    fileName?: boolean
    mimeType?: boolean
    data?: boolean
    fileSize?: boolean
    createdAt?: boolean
    plot?: boolean | PlotDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["plotImage"]>

  export type PlotImageSelectScalar = {
    id?: boolean
    plotId?: boolean
    fileName?: boolean
    mimeType?: boolean
    data?: boolean
    fileSize?: boolean
    createdAt?: boolean
  }

  export type PlotImageOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "plotId" | "fileName" | "mimeType" | "data" | "fileSize" | "createdAt", ExtArgs["result"]["plotImage"]>
  export type PlotImageInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    plot?: boolean | PlotDefaultArgs<ExtArgs>
  }
  export type PlotImageIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    plot?: boolean | PlotDefaultArgs<ExtArgs>
  }
  export type PlotImageIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    plot?: boolean | PlotDefaultArgs<ExtArgs>
  }

  export type $PlotImagePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PlotImage"
    objects: {
      plot: Prisma.$PlotPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      plotId: string
      fileName: string
      mimeType: string
      data: Prisma.Bytes
      fileSize: number
      createdAt: Date
    }, ExtArgs["result"]["plotImage"]>
    composites: {}
  }

  type PlotImageGetPayload<S extends boolean | null | undefined | PlotImageDefaultArgs> = $Result.GetResult<Prisma.$PlotImagePayload, S>

  type PlotImageCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PlotImageFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PlotImageCountAggregateInputType | true
    }

  export interface PlotImageDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PlotImage'], meta: { name: 'PlotImage' } }
    /**
     * Find zero or one PlotImage that matches the filter.
     * @param {PlotImageFindUniqueArgs} args - Arguments to find a PlotImage
     * @example
     * // Get one PlotImage
     * const plotImage = await prisma.plotImage.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PlotImageFindUniqueArgs>(args: SelectSubset<T, PlotImageFindUniqueArgs<ExtArgs>>): Prisma__PlotImageClient<$Result.GetResult<Prisma.$PlotImagePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PlotImage that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PlotImageFindUniqueOrThrowArgs} args - Arguments to find a PlotImage
     * @example
     * // Get one PlotImage
     * const plotImage = await prisma.plotImage.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PlotImageFindUniqueOrThrowArgs>(args: SelectSubset<T, PlotImageFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PlotImageClient<$Result.GetResult<Prisma.$PlotImagePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PlotImage that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlotImageFindFirstArgs} args - Arguments to find a PlotImage
     * @example
     * // Get one PlotImage
     * const plotImage = await prisma.plotImage.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PlotImageFindFirstArgs>(args?: SelectSubset<T, PlotImageFindFirstArgs<ExtArgs>>): Prisma__PlotImageClient<$Result.GetResult<Prisma.$PlotImagePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PlotImage that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlotImageFindFirstOrThrowArgs} args - Arguments to find a PlotImage
     * @example
     * // Get one PlotImage
     * const plotImage = await prisma.plotImage.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PlotImageFindFirstOrThrowArgs>(args?: SelectSubset<T, PlotImageFindFirstOrThrowArgs<ExtArgs>>): Prisma__PlotImageClient<$Result.GetResult<Prisma.$PlotImagePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PlotImages that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlotImageFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PlotImages
     * const plotImages = await prisma.plotImage.findMany()
     * 
     * // Get first 10 PlotImages
     * const plotImages = await prisma.plotImage.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const plotImageWithIdOnly = await prisma.plotImage.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PlotImageFindManyArgs>(args?: SelectSubset<T, PlotImageFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PlotImagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PlotImage.
     * @param {PlotImageCreateArgs} args - Arguments to create a PlotImage.
     * @example
     * // Create one PlotImage
     * const PlotImage = await prisma.plotImage.create({
     *   data: {
     *     // ... data to create a PlotImage
     *   }
     * })
     * 
     */
    create<T extends PlotImageCreateArgs>(args: SelectSubset<T, PlotImageCreateArgs<ExtArgs>>): Prisma__PlotImageClient<$Result.GetResult<Prisma.$PlotImagePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PlotImages.
     * @param {PlotImageCreateManyArgs} args - Arguments to create many PlotImages.
     * @example
     * // Create many PlotImages
     * const plotImage = await prisma.plotImage.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PlotImageCreateManyArgs>(args?: SelectSubset<T, PlotImageCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PlotImages and returns the data saved in the database.
     * @param {PlotImageCreateManyAndReturnArgs} args - Arguments to create many PlotImages.
     * @example
     * // Create many PlotImages
     * const plotImage = await prisma.plotImage.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PlotImages and only return the `id`
     * const plotImageWithIdOnly = await prisma.plotImage.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PlotImageCreateManyAndReturnArgs>(args?: SelectSubset<T, PlotImageCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PlotImagePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PlotImage.
     * @param {PlotImageDeleteArgs} args - Arguments to delete one PlotImage.
     * @example
     * // Delete one PlotImage
     * const PlotImage = await prisma.plotImage.delete({
     *   where: {
     *     // ... filter to delete one PlotImage
     *   }
     * })
     * 
     */
    delete<T extends PlotImageDeleteArgs>(args: SelectSubset<T, PlotImageDeleteArgs<ExtArgs>>): Prisma__PlotImageClient<$Result.GetResult<Prisma.$PlotImagePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PlotImage.
     * @param {PlotImageUpdateArgs} args - Arguments to update one PlotImage.
     * @example
     * // Update one PlotImage
     * const plotImage = await prisma.plotImage.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PlotImageUpdateArgs>(args: SelectSubset<T, PlotImageUpdateArgs<ExtArgs>>): Prisma__PlotImageClient<$Result.GetResult<Prisma.$PlotImagePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PlotImages.
     * @param {PlotImageDeleteManyArgs} args - Arguments to filter PlotImages to delete.
     * @example
     * // Delete a few PlotImages
     * const { count } = await prisma.plotImage.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PlotImageDeleteManyArgs>(args?: SelectSubset<T, PlotImageDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PlotImages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlotImageUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PlotImages
     * const plotImage = await prisma.plotImage.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PlotImageUpdateManyArgs>(args: SelectSubset<T, PlotImageUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PlotImages and returns the data updated in the database.
     * @param {PlotImageUpdateManyAndReturnArgs} args - Arguments to update many PlotImages.
     * @example
     * // Update many PlotImages
     * const plotImage = await prisma.plotImage.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PlotImages and only return the `id`
     * const plotImageWithIdOnly = await prisma.plotImage.updateManyAndReturn({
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
    updateManyAndReturn<T extends PlotImageUpdateManyAndReturnArgs>(args: SelectSubset<T, PlotImageUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PlotImagePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PlotImage.
     * @param {PlotImageUpsertArgs} args - Arguments to update or create a PlotImage.
     * @example
     * // Update or create a PlotImage
     * const plotImage = await prisma.plotImage.upsert({
     *   create: {
     *     // ... data to create a PlotImage
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PlotImage we want to update
     *   }
     * })
     */
    upsert<T extends PlotImageUpsertArgs>(args: SelectSubset<T, PlotImageUpsertArgs<ExtArgs>>): Prisma__PlotImageClient<$Result.GetResult<Prisma.$PlotImagePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PlotImages.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlotImageCountArgs} args - Arguments to filter PlotImages to count.
     * @example
     * // Count the number of PlotImages
     * const count = await prisma.plotImage.count({
     *   where: {
     *     // ... the filter for the PlotImages we want to count
     *   }
     * })
    **/
    count<T extends PlotImageCountArgs>(
      args?: Subset<T, PlotImageCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PlotImageCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PlotImage.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlotImageAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends PlotImageAggregateArgs>(args: Subset<T, PlotImageAggregateArgs>): Prisma.PrismaPromise<GetPlotImageAggregateType<T>>

    /**
     * Group by PlotImage.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlotImageGroupByArgs} args - Group by arguments.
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
      T extends PlotImageGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PlotImageGroupByArgs['orderBy'] }
        : { orderBy?: PlotImageGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, PlotImageGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPlotImageGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PlotImage model
   */
  readonly fields: PlotImageFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PlotImage.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PlotImageClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    plot<T extends PlotDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PlotDefaultArgs<ExtArgs>>): Prisma__PlotClient<$Result.GetResult<Prisma.$PlotPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the PlotImage model
   */
  interface PlotImageFieldRefs {
    readonly id: FieldRef<"PlotImage", 'String'>
    readonly plotId: FieldRef<"PlotImage", 'String'>
    readonly fileName: FieldRef<"PlotImage", 'String'>
    readonly mimeType: FieldRef<"PlotImage", 'String'>
    readonly data: FieldRef<"PlotImage", 'Bytes'>
    readonly fileSize: FieldRef<"PlotImage", 'Int'>
    readonly createdAt: FieldRef<"PlotImage", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PlotImage findUnique
   */
  export type PlotImageFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlotImage
     */
    select?: PlotImageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlotImage
     */
    omit?: PlotImageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlotImageInclude<ExtArgs> | null
    /**
     * Filter, which PlotImage to fetch.
     */
    where: PlotImageWhereUniqueInput
  }

  /**
   * PlotImage findUniqueOrThrow
   */
  export type PlotImageFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlotImage
     */
    select?: PlotImageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlotImage
     */
    omit?: PlotImageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlotImageInclude<ExtArgs> | null
    /**
     * Filter, which PlotImage to fetch.
     */
    where: PlotImageWhereUniqueInput
  }

  /**
   * PlotImage findFirst
   */
  export type PlotImageFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlotImage
     */
    select?: PlotImageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlotImage
     */
    omit?: PlotImageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlotImageInclude<ExtArgs> | null
    /**
     * Filter, which PlotImage to fetch.
     */
    where?: PlotImageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PlotImages to fetch.
     */
    orderBy?: PlotImageOrderByWithRelationInput | PlotImageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PlotImages.
     */
    cursor?: PlotImageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PlotImages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PlotImages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PlotImages.
     */
    distinct?: PlotImageScalarFieldEnum | PlotImageScalarFieldEnum[]
  }

  /**
   * PlotImage findFirstOrThrow
   */
  export type PlotImageFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlotImage
     */
    select?: PlotImageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlotImage
     */
    omit?: PlotImageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlotImageInclude<ExtArgs> | null
    /**
     * Filter, which PlotImage to fetch.
     */
    where?: PlotImageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PlotImages to fetch.
     */
    orderBy?: PlotImageOrderByWithRelationInput | PlotImageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PlotImages.
     */
    cursor?: PlotImageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PlotImages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PlotImages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PlotImages.
     */
    distinct?: PlotImageScalarFieldEnum | PlotImageScalarFieldEnum[]
  }

  /**
   * PlotImage findMany
   */
  export type PlotImageFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlotImage
     */
    select?: PlotImageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlotImage
     */
    omit?: PlotImageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlotImageInclude<ExtArgs> | null
    /**
     * Filter, which PlotImages to fetch.
     */
    where?: PlotImageWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PlotImages to fetch.
     */
    orderBy?: PlotImageOrderByWithRelationInput | PlotImageOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PlotImages.
     */
    cursor?: PlotImageWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PlotImages from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PlotImages.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PlotImages.
     */
    distinct?: PlotImageScalarFieldEnum | PlotImageScalarFieldEnum[]
  }

  /**
   * PlotImage create
   */
  export type PlotImageCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlotImage
     */
    select?: PlotImageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlotImage
     */
    omit?: PlotImageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlotImageInclude<ExtArgs> | null
    /**
     * The data needed to create a PlotImage.
     */
    data: XOR<PlotImageCreateInput, PlotImageUncheckedCreateInput>
  }

  /**
   * PlotImage createMany
   */
  export type PlotImageCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PlotImages.
     */
    data: PlotImageCreateManyInput | PlotImageCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PlotImage createManyAndReturn
   */
  export type PlotImageCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlotImage
     */
    select?: PlotImageSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PlotImage
     */
    omit?: PlotImageOmit<ExtArgs> | null
    /**
     * The data used to create many PlotImages.
     */
    data: PlotImageCreateManyInput | PlotImageCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlotImageIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * PlotImage update
   */
  export type PlotImageUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlotImage
     */
    select?: PlotImageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlotImage
     */
    omit?: PlotImageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlotImageInclude<ExtArgs> | null
    /**
     * The data needed to update a PlotImage.
     */
    data: XOR<PlotImageUpdateInput, PlotImageUncheckedUpdateInput>
    /**
     * Choose, which PlotImage to update.
     */
    where: PlotImageWhereUniqueInput
  }

  /**
   * PlotImage updateMany
   */
  export type PlotImageUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PlotImages.
     */
    data: XOR<PlotImageUpdateManyMutationInput, PlotImageUncheckedUpdateManyInput>
    /**
     * Filter which PlotImages to update
     */
    where?: PlotImageWhereInput
    /**
     * Limit how many PlotImages to update.
     */
    limit?: number
  }

  /**
   * PlotImage updateManyAndReturn
   */
  export type PlotImageUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlotImage
     */
    select?: PlotImageSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PlotImage
     */
    omit?: PlotImageOmit<ExtArgs> | null
    /**
     * The data used to update PlotImages.
     */
    data: XOR<PlotImageUpdateManyMutationInput, PlotImageUncheckedUpdateManyInput>
    /**
     * Filter which PlotImages to update
     */
    where?: PlotImageWhereInput
    /**
     * Limit how many PlotImages to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlotImageIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * PlotImage upsert
   */
  export type PlotImageUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlotImage
     */
    select?: PlotImageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlotImage
     */
    omit?: PlotImageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlotImageInclude<ExtArgs> | null
    /**
     * The filter to search for the PlotImage to update in case it exists.
     */
    where: PlotImageWhereUniqueInput
    /**
     * In case the PlotImage found by the `where` argument doesn't exist, create a new PlotImage with this data.
     */
    create: XOR<PlotImageCreateInput, PlotImageUncheckedCreateInput>
    /**
     * In case the PlotImage was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PlotImageUpdateInput, PlotImageUncheckedUpdateInput>
  }

  /**
   * PlotImage delete
   */
  export type PlotImageDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlotImage
     */
    select?: PlotImageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlotImage
     */
    omit?: PlotImageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlotImageInclude<ExtArgs> | null
    /**
     * Filter which PlotImage to delete.
     */
    where: PlotImageWhereUniqueInput
  }

  /**
   * PlotImage deleteMany
   */
  export type PlotImageDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PlotImages to delete
     */
    where?: PlotImageWhereInput
    /**
     * Limit how many PlotImages to delete.
     */
    limit?: number
  }

  /**
   * PlotImage without action
   */
  export type PlotImageDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlotImage
     */
    select?: PlotImageSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlotImage
     */
    omit?: PlotImageOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlotImageInclude<ExtArgs> | null
  }


  /**
   * Model Owner
   */

  export type AggregateOwner = {
    _count: OwnerCountAggregateOutputType | null
    _min: OwnerMinAggregateOutputType | null
    _max: OwnerMaxAggregateOutputType | null
  }

  export type OwnerMinAggregateOutputType = {
    id: string | null
    plotId: string | null
    ownerName: string | null
    ownerMobile: string | null
    residentOf: string | null
    representedBy: string | null
    representativeMobile: string | null
    relationWithOwner: string | null
  }

  export type OwnerMaxAggregateOutputType = {
    id: string | null
    plotId: string | null
    ownerName: string | null
    ownerMobile: string | null
    residentOf: string | null
    representedBy: string | null
    representativeMobile: string | null
    relationWithOwner: string | null
  }

  export type OwnerCountAggregateOutputType = {
    id: number
    plotId: number
    ownerName: number
    ownerMobile: number
    residentOf: number
    representedBy: number
    representativeMobile: number
    relationWithOwner: number
    _all: number
  }


  export type OwnerMinAggregateInputType = {
    id?: true
    plotId?: true
    ownerName?: true
    ownerMobile?: true
    residentOf?: true
    representedBy?: true
    representativeMobile?: true
    relationWithOwner?: true
  }

  export type OwnerMaxAggregateInputType = {
    id?: true
    plotId?: true
    ownerName?: true
    ownerMobile?: true
    residentOf?: true
    representedBy?: true
    representativeMobile?: true
    relationWithOwner?: true
  }

  export type OwnerCountAggregateInputType = {
    id?: true
    plotId?: true
    ownerName?: true
    ownerMobile?: true
    residentOf?: true
    representedBy?: true
    representativeMobile?: true
    relationWithOwner?: true
    _all?: true
  }

  export type OwnerAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Owner to aggregate.
     */
    where?: OwnerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Owners to fetch.
     */
    orderBy?: OwnerOrderByWithRelationInput | OwnerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OwnerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Owners from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Owners.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Owners
    **/
    _count?: true | OwnerCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OwnerMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OwnerMaxAggregateInputType
  }

  export type GetOwnerAggregateType<T extends OwnerAggregateArgs> = {
        [P in keyof T & keyof AggregateOwner]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOwner[P]>
      : GetScalarType<T[P], AggregateOwner[P]>
  }




  export type OwnerGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OwnerWhereInput
    orderBy?: OwnerOrderByWithAggregationInput | OwnerOrderByWithAggregationInput[]
    by: OwnerScalarFieldEnum[] | OwnerScalarFieldEnum
    having?: OwnerScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OwnerCountAggregateInputType | true
    _min?: OwnerMinAggregateInputType
    _max?: OwnerMaxAggregateInputType
  }

  export type OwnerGroupByOutputType = {
    id: string
    plotId: string
    ownerName: string
    ownerMobile: string | null
    residentOf: string | null
    representedBy: string | null
    representativeMobile: string | null
    relationWithOwner: string | null
    _count: OwnerCountAggregateOutputType | null
    _min: OwnerMinAggregateOutputType | null
    _max: OwnerMaxAggregateOutputType | null
  }

  type GetOwnerGroupByPayload<T extends OwnerGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OwnerGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OwnerGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OwnerGroupByOutputType[P]>
            : GetScalarType<T[P], OwnerGroupByOutputType[P]>
        }
      >
    >


  export type OwnerSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    plotId?: boolean
    ownerName?: boolean
    ownerMobile?: boolean
    residentOf?: boolean
    representedBy?: boolean
    representativeMobile?: boolean
    relationWithOwner?: boolean
    plot?: boolean | PlotDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["owner"]>

  export type OwnerSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    plotId?: boolean
    ownerName?: boolean
    ownerMobile?: boolean
    residentOf?: boolean
    representedBy?: boolean
    representativeMobile?: boolean
    relationWithOwner?: boolean
    plot?: boolean | PlotDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["owner"]>

  export type OwnerSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    plotId?: boolean
    ownerName?: boolean
    ownerMobile?: boolean
    residentOf?: boolean
    representedBy?: boolean
    representativeMobile?: boolean
    relationWithOwner?: boolean
    plot?: boolean | PlotDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["owner"]>

  export type OwnerSelectScalar = {
    id?: boolean
    plotId?: boolean
    ownerName?: boolean
    ownerMobile?: boolean
    residentOf?: boolean
    representedBy?: boolean
    representativeMobile?: boolean
    relationWithOwner?: boolean
  }

  export type OwnerOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "plotId" | "ownerName" | "ownerMobile" | "residentOf" | "representedBy" | "representativeMobile" | "relationWithOwner", ExtArgs["result"]["owner"]>
  export type OwnerInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    plot?: boolean | PlotDefaultArgs<ExtArgs>
  }
  export type OwnerIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    plot?: boolean | PlotDefaultArgs<ExtArgs>
  }
  export type OwnerIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    plot?: boolean | PlotDefaultArgs<ExtArgs>
  }

  export type $OwnerPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Owner"
    objects: {
      plot: Prisma.$PlotPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      plotId: string
      ownerName: string
      ownerMobile: string | null
      residentOf: string | null
      representedBy: string | null
      representativeMobile: string | null
      relationWithOwner: string | null
    }, ExtArgs["result"]["owner"]>
    composites: {}
  }

  type OwnerGetPayload<S extends boolean | null | undefined | OwnerDefaultArgs> = $Result.GetResult<Prisma.$OwnerPayload, S>

  type OwnerCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<OwnerFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: OwnerCountAggregateInputType | true
    }

  export interface OwnerDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Owner'], meta: { name: 'Owner' } }
    /**
     * Find zero or one Owner that matches the filter.
     * @param {OwnerFindUniqueArgs} args - Arguments to find a Owner
     * @example
     * // Get one Owner
     * const owner = await prisma.owner.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OwnerFindUniqueArgs>(args: SelectSubset<T, OwnerFindUniqueArgs<ExtArgs>>): Prisma__OwnerClient<$Result.GetResult<Prisma.$OwnerPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Owner that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {OwnerFindUniqueOrThrowArgs} args - Arguments to find a Owner
     * @example
     * // Get one Owner
     * const owner = await prisma.owner.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OwnerFindUniqueOrThrowArgs>(args: SelectSubset<T, OwnerFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OwnerClient<$Result.GetResult<Prisma.$OwnerPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Owner that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OwnerFindFirstArgs} args - Arguments to find a Owner
     * @example
     * // Get one Owner
     * const owner = await prisma.owner.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OwnerFindFirstArgs>(args?: SelectSubset<T, OwnerFindFirstArgs<ExtArgs>>): Prisma__OwnerClient<$Result.GetResult<Prisma.$OwnerPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Owner that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OwnerFindFirstOrThrowArgs} args - Arguments to find a Owner
     * @example
     * // Get one Owner
     * const owner = await prisma.owner.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OwnerFindFirstOrThrowArgs>(args?: SelectSubset<T, OwnerFindFirstOrThrowArgs<ExtArgs>>): Prisma__OwnerClient<$Result.GetResult<Prisma.$OwnerPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Owners that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OwnerFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Owners
     * const owners = await prisma.owner.findMany()
     * 
     * // Get first 10 Owners
     * const owners = await prisma.owner.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const ownerWithIdOnly = await prisma.owner.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends OwnerFindManyArgs>(args?: SelectSubset<T, OwnerFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OwnerPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Owner.
     * @param {OwnerCreateArgs} args - Arguments to create a Owner.
     * @example
     * // Create one Owner
     * const Owner = await prisma.owner.create({
     *   data: {
     *     // ... data to create a Owner
     *   }
     * })
     * 
     */
    create<T extends OwnerCreateArgs>(args: SelectSubset<T, OwnerCreateArgs<ExtArgs>>): Prisma__OwnerClient<$Result.GetResult<Prisma.$OwnerPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Owners.
     * @param {OwnerCreateManyArgs} args - Arguments to create many Owners.
     * @example
     * // Create many Owners
     * const owner = await prisma.owner.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OwnerCreateManyArgs>(args?: SelectSubset<T, OwnerCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Owners and returns the data saved in the database.
     * @param {OwnerCreateManyAndReturnArgs} args - Arguments to create many Owners.
     * @example
     * // Create many Owners
     * const owner = await prisma.owner.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Owners and only return the `id`
     * const ownerWithIdOnly = await prisma.owner.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends OwnerCreateManyAndReturnArgs>(args?: SelectSubset<T, OwnerCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OwnerPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Owner.
     * @param {OwnerDeleteArgs} args - Arguments to delete one Owner.
     * @example
     * // Delete one Owner
     * const Owner = await prisma.owner.delete({
     *   where: {
     *     // ... filter to delete one Owner
     *   }
     * })
     * 
     */
    delete<T extends OwnerDeleteArgs>(args: SelectSubset<T, OwnerDeleteArgs<ExtArgs>>): Prisma__OwnerClient<$Result.GetResult<Prisma.$OwnerPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Owner.
     * @param {OwnerUpdateArgs} args - Arguments to update one Owner.
     * @example
     * // Update one Owner
     * const owner = await prisma.owner.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OwnerUpdateArgs>(args: SelectSubset<T, OwnerUpdateArgs<ExtArgs>>): Prisma__OwnerClient<$Result.GetResult<Prisma.$OwnerPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Owners.
     * @param {OwnerDeleteManyArgs} args - Arguments to filter Owners to delete.
     * @example
     * // Delete a few Owners
     * const { count } = await prisma.owner.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OwnerDeleteManyArgs>(args?: SelectSubset<T, OwnerDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Owners.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OwnerUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Owners
     * const owner = await prisma.owner.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OwnerUpdateManyArgs>(args: SelectSubset<T, OwnerUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Owners and returns the data updated in the database.
     * @param {OwnerUpdateManyAndReturnArgs} args - Arguments to update many Owners.
     * @example
     * // Update many Owners
     * const owner = await prisma.owner.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Owners and only return the `id`
     * const ownerWithIdOnly = await prisma.owner.updateManyAndReturn({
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
    updateManyAndReturn<T extends OwnerUpdateManyAndReturnArgs>(args: SelectSubset<T, OwnerUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OwnerPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Owner.
     * @param {OwnerUpsertArgs} args - Arguments to update or create a Owner.
     * @example
     * // Update or create a Owner
     * const owner = await prisma.owner.upsert({
     *   create: {
     *     // ... data to create a Owner
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Owner we want to update
     *   }
     * })
     */
    upsert<T extends OwnerUpsertArgs>(args: SelectSubset<T, OwnerUpsertArgs<ExtArgs>>): Prisma__OwnerClient<$Result.GetResult<Prisma.$OwnerPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Owners.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OwnerCountArgs} args - Arguments to filter Owners to count.
     * @example
     * // Count the number of Owners
     * const count = await prisma.owner.count({
     *   where: {
     *     // ... the filter for the Owners we want to count
     *   }
     * })
    **/
    count<T extends OwnerCountArgs>(
      args?: Subset<T, OwnerCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OwnerCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Owner.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OwnerAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends OwnerAggregateArgs>(args: Subset<T, OwnerAggregateArgs>): Prisma.PrismaPromise<GetOwnerAggregateType<T>>

    /**
     * Group by Owner.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OwnerGroupByArgs} args - Group by arguments.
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
      T extends OwnerGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OwnerGroupByArgs['orderBy'] }
        : { orderBy?: OwnerGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, OwnerGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOwnerGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Owner model
   */
  readonly fields: OwnerFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Owner.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OwnerClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    plot<T extends PlotDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PlotDefaultArgs<ExtArgs>>): Prisma__PlotClient<$Result.GetResult<Prisma.$PlotPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the Owner model
   */
  interface OwnerFieldRefs {
    readonly id: FieldRef<"Owner", 'String'>
    readonly plotId: FieldRef<"Owner", 'String'>
    readonly ownerName: FieldRef<"Owner", 'String'>
    readonly ownerMobile: FieldRef<"Owner", 'String'>
    readonly residentOf: FieldRef<"Owner", 'String'>
    readonly representedBy: FieldRef<"Owner", 'String'>
    readonly representativeMobile: FieldRef<"Owner", 'String'>
    readonly relationWithOwner: FieldRef<"Owner", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Owner findUnique
   */
  export type OwnerFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Owner
     */
    select?: OwnerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Owner
     */
    omit?: OwnerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OwnerInclude<ExtArgs> | null
    /**
     * Filter, which Owner to fetch.
     */
    where: OwnerWhereUniqueInput
  }

  /**
   * Owner findUniqueOrThrow
   */
  export type OwnerFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Owner
     */
    select?: OwnerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Owner
     */
    omit?: OwnerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OwnerInclude<ExtArgs> | null
    /**
     * Filter, which Owner to fetch.
     */
    where: OwnerWhereUniqueInput
  }

  /**
   * Owner findFirst
   */
  export type OwnerFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Owner
     */
    select?: OwnerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Owner
     */
    omit?: OwnerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OwnerInclude<ExtArgs> | null
    /**
     * Filter, which Owner to fetch.
     */
    where?: OwnerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Owners to fetch.
     */
    orderBy?: OwnerOrderByWithRelationInput | OwnerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Owners.
     */
    cursor?: OwnerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Owners from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Owners.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Owners.
     */
    distinct?: OwnerScalarFieldEnum | OwnerScalarFieldEnum[]
  }

  /**
   * Owner findFirstOrThrow
   */
  export type OwnerFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Owner
     */
    select?: OwnerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Owner
     */
    omit?: OwnerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OwnerInclude<ExtArgs> | null
    /**
     * Filter, which Owner to fetch.
     */
    where?: OwnerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Owners to fetch.
     */
    orderBy?: OwnerOrderByWithRelationInput | OwnerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Owners.
     */
    cursor?: OwnerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Owners from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Owners.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Owners.
     */
    distinct?: OwnerScalarFieldEnum | OwnerScalarFieldEnum[]
  }

  /**
   * Owner findMany
   */
  export type OwnerFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Owner
     */
    select?: OwnerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Owner
     */
    omit?: OwnerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OwnerInclude<ExtArgs> | null
    /**
     * Filter, which Owners to fetch.
     */
    where?: OwnerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Owners to fetch.
     */
    orderBy?: OwnerOrderByWithRelationInput | OwnerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Owners.
     */
    cursor?: OwnerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Owners from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Owners.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Owners.
     */
    distinct?: OwnerScalarFieldEnum | OwnerScalarFieldEnum[]
  }

  /**
   * Owner create
   */
  export type OwnerCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Owner
     */
    select?: OwnerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Owner
     */
    omit?: OwnerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OwnerInclude<ExtArgs> | null
    /**
     * The data needed to create a Owner.
     */
    data: XOR<OwnerCreateInput, OwnerUncheckedCreateInput>
  }

  /**
   * Owner createMany
   */
  export type OwnerCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Owners.
     */
    data: OwnerCreateManyInput | OwnerCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Owner createManyAndReturn
   */
  export type OwnerCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Owner
     */
    select?: OwnerSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Owner
     */
    omit?: OwnerOmit<ExtArgs> | null
    /**
     * The data used to create many Owners.
     */
    data: OwnerCreateManyInput | OwnerCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OwnerIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Owner update
   */
  export type OwnerUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Owner
     */
    select?: OwnerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Owner
     */
    omit?: OwnerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OwnerInclude<ExtArgs> | null
    /**
     * The data needed to update a Owner.
     */
    data: XOR<OwnerUpdateInput, OwnerUncheckedUpdateInput>
    /**
     * Choose, which Owner to update.
     */
    where: OwnerWhereUniqueInput
  }

  /**
   * Owner updateMany
   */
  export type OwnerUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Owners.
     */
    data: XOR<OwnerUpdateManyMutationInput, OwnerUncheckedUpdateManyInput>
    /**
     * Filter which Owners to update
     */
    where?: OwnerWhereInput
    /**
     * Limit how many Owners to update.
     */
    limit?: number
  }

  /**
   * Owner updateManyAndReturn
   */
  export type OwnerUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Owner
     */
    select?: OwnerSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Owner
     */
    omit?: OwnerOmit<ExtArgs> | null
    /**
     * The data used to update Owners.
     */
    data: XOR<OwnerUpdateManyMutationInput, OwnerUncheckedUpdateManyInput>
    /**
     * Filter which Owners to update
     */
    where?: OwnerWhereInput
    /**
     * Limit how many Owners to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OwnerIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Owner upsert
   */
  export type OwnerUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Owner
     */
    select?: OwnerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Owner
     */
    omit?: OwnerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OwnerInclude<ExtArgs> | null
    /**
     * The filter to search for the Owner to update in case it exists.
     */
    where: OwnerWhereUniqueInput
    /**
     * In case the Owner found by the `where` argument doesn't exist, create a new Owner with this data.
     */
    create: XOR<OwnerCreateInput, OwnerUncheckedCreateInput>
    /**
     * In case the Owner was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OwnerUpdateInput, OwnerUncheckedUpdateInput>
  }

  /**
   * Owner delete
   */
  export type OwnerDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Owner
     */
    select?: OwnerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Owner
     */
    omit?: OwnerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OwnerInclude<ExtArgs> | null
    /**
     * Filter which Owner to delete.
     */
    where: OwnerWhereUniqueInput
  }

  /**
   * Owner deleteMany
   */
  export type OwnerDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Owners to delete
     */
    where?: OwnerWhereInput
    /**
     * Limit how many Owners to delete.
     */
    limit?: number
  }

  /**
   * Owner without action
   */
  export type OwnerDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Owner
     */
    select?: OwnerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Owner
     */
    omit?: OwnerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OwnerInclude<ExtArgs> | null
  }


  /**
   * Model SaleInfo
   */

  export type AggregateSaleInfo = {
    _count: SaleInfoCountAggregateOutputType | null
    _avg: SaleInfoAvgAggregateOutputType | null
    _sum: SaleInfoSumAggregateOutputType | null
    _min: SaleInfoMinAggregateOutputType | null
    _max: SaleInfoMaxAggregateOutputType | null
  }

  export type SaleInfoAvgAggregateOutputType = {
    saleCount: number | null
  }

  export type SaleInfoSumAggregateOutputType = {
    saleCount: number | null
  }

  export type SaleInfoMinAggregateOutputType = {
    id: string | null
    plotId: string | null
    saleDeedNumber: string | null
    saleDeedDate: Date | null
    registrationOffice: string | null
    registeredAtSro: string | null
    saleCount: number | null
  }

  export type SaleInfoMaxAggregateOutputType = {
    id: string | null
    plotId: string | null
    saleDeedNumber: string | null
    saleDeedDate: Date | null
    registrationOffice: string | null
    registeredAtSro: string | null
    saleCount: number | null
  }

  export type SaleInfoCountAggregateOutputType = {
    id: number
    plotId: number
    saleDeedNumber: number
    saleDeedDate: number
    registrationOffice: number
    registeredAtSro: number
    saleCount: number
    _all: number
  }


  export type SaleInfoAvgAggregateInputType = {
    saleCount?: true
  }

  export type SaleInfoSumAggregateInputType = {
    saleCount?: true
  }

  export type SaleInfoMinAggregateInputType = {
    id?: true
    plotId?: true
    saleDeedNumber?: true
    saleDeedDate?: true
    registrationOffice?: true
    registeredAtSro?: true
    saleCount?: true
  }

  export type SaleInfoMaxAggregateInputType = {
    id?: true
    plotId?: true
    saleDeedNumber?: true
    saleDeedDate?: true
    registrationOffice?: true
    registeredAtSro?: true
    saleCount?: true
  }

  export type SaleInfoCountAggregateInputType = {
    id?: true
    plotId?: true
    saleDeedNumber?: true
    saleDeedDate?: true
    registrationOffice?: true
    registeredAtSro?: true
    saleCount?: true
    _all?: true
  }

  export type SaleInfoAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SaleInfo to aggregate.
     */
    where?: SaleInfoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SaleInfos to fetch.
     */
    orderBy?: SaleInfoOrderByWithRelationInput | SaleInfoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SaleInfoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SaleInfos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SaleInfos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SaleInfos
    **/
    _count?: true | SaleInfoCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SaleInfoAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SaleInfoSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SaleInfoMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SaleInfoMaxAggregateInputType
  }

  export type GetSaleInfoAggregateType<T extends SaleInfoAggregateArgs> = {
        [P in keyof T & keyof AggregateSaleInfo]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSaleInfo[P]>
      : GetScalarType<T[P], AggregateSaleInfo[P]>
  }




  export type SaleInfoGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SaleInfoWhereInput
    orderBy?: SaleInfoOrderByWithAggregationInput | SaleInfoOrderByWithAggregationInput[]
    by: SaleInfoScalarFieldEnum[] | SaleInfoScalarFieldEnum
    having?: SaleInfoScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SaleInfoCountAggregateInputType | true
    _avg?: SaleInfoAvgAggregateInputType
    _sum?: SaleInfoSumAggregateInputType
    _min?: SaleInfoMinAggregateInputType
    _max?: SaleInfoMaxAggregateInputType
  }

  export type SaleInfoGroupByOutputType = {
    id: string
    plotId: string
    saleDeedNumber: string | null
    saleDeedDate: Date | null
    registrationOffice: string | null
    registeredAtSro: string | null
    saleCount: number | null
    _count: SaleInfoCountAggregateOutputType | null
    _avg: SaleInfoAvgAggregateOutputType | null
    _sum: SaleInfoSumAggregateOutputType | null
    _min: SaleInfoMinAggregateOutputType | null
    _max: SaleInfoMaxAggregateOutputType | null
  }

  type GetSaleInfoGroupByPayload<T extends SaleInfoGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SaleInfoGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SaleInfoGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SaleInfoGroupByOutputType[P]>
            : GetScalarType<T[P], SaleInfoGroupByOutputType[P]>
        }
      >
    >


  export type SaleInfoSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    plotId?: boolean
    saleDeedNumber?: boolean
    saleDeedDate?: boolean
    registrationOffice?: boolean
    registeredAtSro?: boolean
    saleCount?: boolean
    plot?: boolean | PlotDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["saleInfo"]>

  export type SaleInfoSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    plotId?: boolean
    saleDeedNumber?: boolean
    saleDeedDate?: boolean
    registrationOffice?: boolean
    registeredAtSro?: boolean
    saleCount?: boolean
    plot?: boolean | PlotDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["saleInfo"]>

  export type SaleInfoSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    plotId?: boolean
    saleDeedNumber?: boolean
    saleDeedDate?: boolean
    registrationOffice?: boolean
    registeredAtSro?: boolean
    saleCount?: boolean
    plot?: boolean | PlotDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["saleInfo"]>

  export type SaleInfoSelectScalar = {
    id?: boolean
    plotId?: boolean
    saleDeedNumber?: boolean
    saleDeedDate?: boolean
    registrationOffice?: boolean
    registeredAtSro?: boolean
    saleCount?: boolean
  }

  export type SaleInfoOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "plotId" | "saleDeedNumber" | "saleDeedDate" | "registrationOffice" | "registeredAtSro" | "saleCount", ExtArgs["result"]["saleInfo"]>
  export type SaleInfoInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    plot?: boolean | PlotDefaultArgs<ExtArgs>
  }
  export type SaleInfoIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    plot?: boolean | PlotDefaultArgs<ExtArgs>
  }
  export type SaleInfoIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    plot?: boolean | PlotDefaultArgs<ExtArgs>
  }

  export type $SaleInfoPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SaleInfo"
    objects: {
      plot: Prisma.$PlotPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      plotId: string
      saleDeedNumber: string | null
      saleDeedDate: Date | null
      registrationOffice: string | null
      registeredAtSro: string | null
      saleCount: number | null
    }, ExtArgs["result"]["saleInfo"]>
    composites: {}
  }

  type SaleInfoGetPayload<S extends boolean | null | undefined | SaleInfoDefaultArgs> = $Result.GetResult<Prisma.$SaleInfoPayload, S>

  type SaleInfoCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SaleInfoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SaleInfoCountAggregateInputType | true
    }

  export interface SaleInfoDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SaleInfo'], meta: { name: 'SaleInfo' } }
    /**
     * Find zero or one SaleInfo that matches the filter.
     * @param {SaleInfoFindUniqueArgs} args - Arguments to find a SaleInfo
     * @example
     * // Get one SaleInfo
     * const saleInfo = await prisma.saleInfo.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SaleInfoFindUniqueArgs>(args: SelectSubset<T, SaleInfoFindUniqueArgs<ExtArgs>>): Prisma__SaleInfoClient<$Result.GetResult<Prisma.$SaleInfoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one SaleInfo that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SaleInfoFindUniqueOrThrowArgs} args - Arguments to find a SaleInfo
     * @example
     * // Get one SaleInfo
     * const saleInfo = await prisma.saleInfo.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SaleInfoFindUniqueOrThrowArgs>(args: SelectSubset<T, SaleInfoFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SaleInfoClient<$Result.GetResult<Prisma.$SaleInfoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SaleInfo that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SaleInfoFindFirstArgs} args - Arguments to find a SaleInfo
     * @example
     * // Get one SaleInfo
     * const saleInfo = await prisma.saleInfo.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SaleInfoFindFirstArgs>(args?: SelectSubset<T, SaleInfoFindFirstArgs<ExtArgs>>): Prisma__SaleInfoClient<$Result.GetResult<Prisma.$SaleInfoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SaleInfo that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SaleInfoFindFirstOrThrowArgs} args - Arguments to find a SaleInfo
     * @example
     * // Get one SaleInfo
     * const saleInfo = await prisma.saleInfo.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SaleInfoFindFirstOrThrowArgs>(args?: SelectSubset<T, SaleInfoFindFirstOrThrowArgs<ExtArgs>>): Prisma__SaleInfoClient<$Result.GetResult<Prisma.$SaleInfoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more SaleInfos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SaleInfoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SaleInfos
     * const saleInfos = await prisma.saleInfo.findMany()
     * 
     * // Get first 10 SaleInfos
     * const saleInfos = await prisma.saleInfo.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const saleInfoWithIdOnly = await prisma.saleInfo.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SaleInfoFindManyArgs>(args?: SelectSubset<T, SaleInfoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SaleInfoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a SaleInfo.
     * @param {SaleInfoCreateArgs} args - Arguments to create a SaleInfo.
     * @example
     * // Create one SaleInfo
     * const SaleInfo = await prisma.saleInfo.create({
     *   data: {
     *     // ... data to create a SaleInfo
     *   }
     * })
     * 
     */
    create<T extends SaleInfoCreateArgs>(args: SelectSubset<T, SaleInfoCreateArgs<ExtArgs>>): Prisma__SaleInfoClient<$Result.GetResult<Prisma.$SaleInfoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many SaleInfos.
     * @param {SaleInfoCreateManyArgs} args - Arguments to create many SaleInfos.
     * @example
     * // Create many SaleInfos
     * const saleInfo = await prisma.saleInfo.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SaleInfoCreateManyArgs>(args?: SelectSubset<T, SaleInfoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SaleInfos and returns the data saved in the database.
     * @param {SaleInfoCreateManyAndReturnArgs} args - Arguments to create many SaleInfos.
     * @example
     * // Create many SaleInfos
     * const saleInfo = await prisma.saleInfo.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SaleInfos and only return the `id`
     * const saleInfoWithIdOnly = await prisma.saleInfo.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SaleInfoCreateManyAndReturnArgs>(args?: SelectSubset<T, SaleInfoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SaleInfoPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a SaleInfo.
     * @param {SaleInfoDeleteArgs} args - Arguments to delete one SaleInfo.
     * @example
     * // Delete one SaleInfo
     * const SaleInfo = await prisma.saleInfo.delete({
     *   where: {
     *     // ... filter to delete one SaleInfo
     *   }
     * })
     * 
     */
    delete<T extends SaleInfoDeleteArgs>(args: SelectSubset<T, SaleInfoDeleteArgs<ExtArgs>>): Prisma__SaleInfoClient<$Result.GetResult<Prisma.$SaleInfoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one SaleInfo.
     * @param {SaleInfoUpdateArgs} args - Arguments to update one SaleInfo.
     * @example
     * // Update one SaleInfo
     * const saleInfo = await prisma.saleInfo.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SaleInfoUpdateArgs>(args: SelectSubset<T, SaleInfoUpdateArgs<ExtArgs>>): Prisma__SaleInfoClient<$Result.GetResult<Prisma.$SaleInfoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more SaleInfos.
     * @param {SaleInfoDeleteManyArgs} args - Arguments to filter SaleInfos to delete.
     * @example
     * // Delete a few SaleInfos
     * const { count } = await prisma.saleInfo.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SaleInfoDeleteManyArgs>(args?: SelectSubset<T, SaleInfoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SaleInfos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SaleInfoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SaleInfos
     * const saleInfo = await prisma.saleInfo.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SaleInfoUpdateManyArgs>(args: SelectSubset<T, SaleInfoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SaleInfos and returns the data updated in the database.
     * @param {SaleInfoUpdateManyAndReturnArgs} args - Arguments to update many SaleInfos.
     * @example
     * // Update many SaleInfos
     * const saleInfo = await prisma.saleInfo.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more SaleInfos and only return the `id`
     * const saleInfoWithIdOnly = await prisma.saleInfo.updateManyAndReturn({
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
    updateManyAndReturn<T extends SaleInfoUpdateManyAndReturnArgs>(args: SelectSubset<T, SaleInfoUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SaleInfoPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one SaleInfo.
     * @param {SaleInfoUpsertArgs} args - Arguments to update or create a SaleInfo.
     * @example
     * // Update or create a SaleInfo
     * const saleInfo = await prisma.saleInfo.upsert({
     *   create: {
     *     // ... data to create a SaleInfo
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SaleInfo we want to update
     *   }
     * })
     */
    upsert<T extends SaleInfoUpsertArgs>(args: SelectSubset<T, SaleInfoUpsertArgs<ExtArgs>>): Prisma__SaleInfoClient<$Result.GetResult<Prisma.$SaleInfoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of SaleInfos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SaleInfoCountArgs} args - Arguments to filter SaleInfos to count.
     * @example
     * // Count the number of SaleInfos
     * const count = await prisma.saleInfo.count({
     *   where: {
     *     // ... the filter for the SaleInfos we want to count
     *   }
     * })
    **/
    count<T extends SaleInfoCountArgs>(
      args?: Subset<T, SaleInfoCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SaleInfoCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SaleInfo.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SaleInfoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends SaleInfoAggregateArgs>(args: Subset<T, SaleInfoAggregateArgs>): Prisma.PrismaPromise<GetSaleInfoAggregateType<T>>

    /**
     * Group by SaleInfo.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SaleInfoGroupByArgs} args - Group by arguments.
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
      T extends SaleInfoGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SaleInfoGroupByArgs['orderBy'] }
        : { orderBy?: SaleInfoGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, SaleInfoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSaleInfoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SaleInfo model
   */
  readonly fields: SaleInfoFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SaleInfo.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SaleInfoClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    plot<T extends PlotDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PlotDefaultArgs<ExtArgs>>): Prisma__PlotClient<$Result.GetResult<Prisma.$PlotPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the SaleInfo model
   */
  interface SaleInfoFieldRefs {
    readonly id: FieldRef<"SaleInfo", 'String'>
    readonly plotId: FieldRef<"SaleInfo", 'String'>
    readonly saleDeedNumber: FieldRef<"SaleInfo", 'String'>
    readonly saleDeedDate: FieldRef<"SaleInfo", 'DateTime'>
    readonly registrationOffice: FieldRef<"SaleInfo", 'String'>
    readonly registeredAtSro: FieldRef<"SaleInfo", 'String'>
    readonly saleCount: FieldRef<"SaleInfo", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * SaleInfo findUnique
   */
  export type SaleInfoFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SaleInfo
     */
    select?: SaleInfoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SaleInfo
     */
    omit?: SaleInfoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SaleInfoInclude<ExtArgs> | null
    /**
     * Filter, which SaleInfo to fetch.
     */
    where: SaleInfoWhereUniqueInput
  }

  /**
   * SaleInfo findUniqueOrThrow
   */
  export type SaleInfoFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SaleInfo
     */
    select?: SaleInfoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SaleInfo
     */
    omit?: SaleInfoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SaleInfoInclude<ExtArgs> | null
    /**
     * Filter, which SaleInfo to fetch.
     */
    where: SaleInfoWhereUniqueInput
  }

  /**
   * SaleInfo findFirst
   */
  export type SaleInfoFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SaleInfo
     */
    select?: SaleInfoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SaleInfo
     */
    omit?: SaleInfoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SaleInfoInclude<ExtArgs> | null
    /**
     * Filter, which SaleInfo to fetch.
     */
    where?: SaleInfoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SaleInfos to fetch.
     */
    orderBy?: SaleInfoOrderByWithRelationInput | SaleInfoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SaleInfos.
     */
    cursor?: SaleInfoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SaleInfos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SaleInfos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SaleInfos.
     */
    distinct?: SaleInfoScalarFieldEnum | SaleInfoScalarFieldEnum[]
  }

  /**
   * SaleInfo findFirstOrThrow
   */
  export type SaleInfoFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SaleInfo
     */
    select?: SaleInfoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SaleInfo
     */
    omit?: SaleInfoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SaleInfoInclude<ExtArgs> | null
    /**
     * Filter, which SaleInfo to fetch.
     */
    where?: SaleInfoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SaleInfos to fetch.
     */
    orderBy?: SaleInfoOrderByWithRelationInput | SaleInfoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SaleInfos.
     */
    cursor?: SaleInfoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SaleInfos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SaleInfos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SaleInfos.
     */
    distinct?: SaleInfoScalarFieldEnum | SaleInfoScalarFieldEnum[]
  }

  /**
   * SaleInfo findMany
   */
  export type SaleInfoFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SaleInfo
     */
    select?: SaleInfoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SaleInfo
     */
    omit?: SaleInfoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SaleInfoInclude<ExtArgs> | null
    /**
     * Filter, which SaleInfos to fetch.
     */
    where?: SaleInfoWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SaleInfos to fetch.
     */
    orderBy?: SaleInfoOrderByWithRelationInput | SaleInfoOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SaleInfos.
     */
    cursor?: SaleInfoWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SaleInfos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SaleInfos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SaleInfos.
     */
    distinct?: SaleInfoScalarFieldEnum | SaleInfoScalarFieldEnum[]
  }

  /**
   * SaleInfo create
   */
  export type SaleInfoCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SaleInfo
     */
    select?: SaleInfoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SaleInfo
     */
    omit?: SaleInfoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SaleInfoInclude<ExtArgs> | null
    /**
     * The data needed to create a SaleInfo.
     */
    data: XOR<SaleInfoCreateInput, SaleInfoUncheckedCreateInput>
  }

  /**
   * SaleInfo createMany
   */
  export type SaleInfoCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SaleInfos.
     */
    data: SaleInfoCreateManyInput | SaleInfoCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SaleInfo createManyAndReturn
   */
  export type SaleInfoCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SaleInfo
     */
    select?: SaleInfoSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SaleInfo
     */
    omit?: SaleInfoOmit<ExtArgs> | null
    /**
     * The data used to create many SaleInfos.
     */
    data: SaleInfoCreateManyInput | SaleInfoCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SaleInfoIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * SaleInfo update
   */
  export type SaleInfoUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SaleInfo
     */
    select?: SaleInfoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SaleInfo
     */
    omit?: SaleInfoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SaleInfoInclude<ExtArgs> | null
    /**
     * The data needed to update a SaleInfo.
     */
    data: XOR<SaleInfoUpdateInput, SaleInfoUncheckedUpdateInput>
    /**
     * Choose, which SaleInfo to update.
     */
    where: SaleInfoWhereUniqueInput
  }

  /**
   * SaleInfo updateMany
   */
  export type SaleInfoUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SaleInfos.
     */
    data: XOR<SaleInfoUpdateManyMutationInput, SaleInfoUncheckedUpdateManyInput>
    /**
     * Filter which SaleInfos to update
     */
    where?: SaleInfoWhereInput
    /**
     * Limit how many SaleInfos to update.
     */
    limit?: number
  }

  /**
   * SaleInfo updateManyAndReturn
   */
  export type SaleInfoUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SaleInfo
     */
    select?: SaleInfoSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SaleInfo
     */
    omit?: SaleInfoOmit<ExtArgs> | null
    /**
     * The data used to update SaleInfos.
     */
    data: XOR<SaleInfoUpdateManyMutationInput, SaleInfoUncheckedUpdateManyInput>
    /**
     * Filter which SaleInfos to update
     */
    where?: SaleInfoWhereInput
    /**
     * Limit how many SaleInfos to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SaleInfoIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * SaleInfo upsert
   */
  export type SaleInfoUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SaleInfo
     */
    select?: SaleInfoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SaleInfo
     */
    omit?: SaleInfoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SaleInfoInclude<ExtArgs> | null
    /**
     * The filter to search for the SaleInfo to update in case it exists.
     */
    where: SaleInfoWhereUniqueInput
    /**
     * In case the SaleInfo found by the `where` argument doesn't exist, create a new SaleInfo with this data.
     */
    create: XOR<SaleInfoCreateInput, SaleInfoUncheckedCreateInput>
    /**
     * In case the SaleInfo was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SaleInfoUpdateInput, SaleInfoUncheckedUpdateInput>
  }

  /**
   * SaleInfo delete
   */
  export type SaleInfoDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SaleInfo
     */
    select?: SaleInfoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SaleInfo
     */
    omit?: SaleInfoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SaleInfoInclude<ExtArgs> | null
    /**
     * Filter which SaleInfo to delete.
     */
    where: SaleInfoWhereUniqueInput
  }

  /**
   * SaleInfo deleteMany
   */
  export type SaleInfoDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SaleInfos to delete
     */
    where?: SaleInfoWhereInput
    /**
     * Limit how many SaleInfos to delete.
     */
    limit?: number
  }

  /**
   * SaleInfo without action
   */
  export type SaleInfoDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SaleInfo
     */
    select?: SaleInfoSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SaleInfo
     */
    omit?: SaleInfoOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SaleInfoInclude<ExtArgs> | null
  }


  /**
   * Model Payment
   */

  export type AggregatePayment = {
    _count: PaymentCountAggregateOutputType | null
    _avg: PaymentAvgAggregateOutputType | null
    _sum: PaymentSumAggregateOutputType | null
    _min: PaymentMinAggregateOutputType | null
    _max: PaymentMaxAggregateOutputType | null
  }

  export type PaymentAvgAggregateOutputType = {
    amount: Decimal | null
  }

  export type PaymentSumAggregateOutputType = {
    amount: Decimal | null
  }

  export type PaymentMinAggregateOutputType = {
    id: string | null
    plotId: string | null
    paymentType: $Enums.PaymentType | null
    payerName: string | null
    referenceNumber: string | null
    amount: Decimal | null
    bank: string | null
    receiptDate: Date | null
    createdAt: Date | null
  }

  export type PaymentMaxAggregateOutputType = {
    id: string | null
    plotId: string | null
    paymentType: $Enums.PaymentType | null
    payerName: string | null
    referenceNumber: string | null
    amount: Decimal | null
    bank: string | null
    receiptDate: Date | null
    createdAt: Date | null
  }

  export type PaymentCountAggregateOutputType = {
    id: number
    plotId: number
    paymentType: number
    payerName: number
    referenceNumber: number
    amount: number
    bank: number
    receiptDate: number
    createdAt: number
    _all: number
  }


  export type PaymentAvgAggregateInputType = {
    amount?: true
  }

  export type PaymentSumAggregateInputType = {
    amount?: true
  }

  export type PaymentMinAggregateInputType = {
    id?: true
    plotId?: true
    paymentType?: true
    payerName?: true
    referenceNumber?: true
    amount?: true
    bank?: true
    receiptDate?: true
    createdAt?: true
  }

  export type PaymentMaxAggregateInputType = {
    id?: true
    plotId?: true
    paymentType?: true
    payerName?: true
    referenceNumber?: true
    amount?: true
    bank?: true
    receiptDate?: true
    createdAt?: true
  }

  export type PaymentCountAggregateInputType = {
    id?: true
    plotId?: true
    paymentType?: true
    payerName?: true
    referenceNumber?: true
    amount?: true
    bank?: true
    receiptDate?: true
    createdAt?: true
    _all?: true
  }

  export type PaymentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Payment to aggregate.
     */
    where?: PaymentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Payments to fetch.
     */
    orderBy?: PaymentOrderByWithRelationInput | PaymentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PaymentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Payments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Payments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Payments
    **/
    _count?: true | PaymentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: PaymentAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: PaymentSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PaymentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PaymentMaxAggregateInputType
  }

  export type GetPaymentAggregateType<T extends PaymentAggregateArgs> = {
        [P in keyof T & keyof AggregatePayment]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePayment[P]>
      : GetScalarType<T[P], AggregatePayment[P]>
  }




  export type PaymentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PaymentWhereInput
    orderBy?: PaymentOrderByWithAggregationInput | PaymentOrderByWithAggregationInput[]
    by: PaymentScalarFieldEnum[] | PaymentScalarFieldEnum
    having?: PaymentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PaymentCountAggregateInputType | true
    _avg?: PaymentAvgAggregateInputType
    _sum?: PaymentSumAggregateInputType
    _min?: PaymentMinAggregateInputType
    _max?: PaymentMaxAggregateInputType
  }

  export type PaymentGroupByOutputType = {
    id: string
    plotId: string
    paymentType: $Enums.PaymentType
    payerName: string | null
    referenceNumber: string | null
    amount: Decimal | null
    bank: string | null
    receiptDate: Date | null
    createdAt: Date
    _count: PaymentCountAggregateOutputType | null
    _avg: PaymentAvgAggregateOutputType | null
    _sum: PaymentSumAggregateOutputType | null
    _min: PaymentMinAggregateOutputType | null
    _max: PaymentMaxAggregateOutputType | null
  }

  type GetPaymentGroupByPayload<T extends PaymentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PaymentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PaymentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PaymentGroupByOutputType[P]>
            : GetScalarType<T[P], PaymentGroupByOutputType[P]>
        }
      >
    >


  export type PaymentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    plotId?: boolean
    paymentType?: boolean
    payerName?: boolean
    referenceNumber?: boolean
    amount?: boolean
    bank?: boolean
    receiptDate?: boolean
    createdAt?: boolean
    plot?: boolean | PlotDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["payment"]>

  export type PaymentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    plotId?: boolean
    paymentType?: boolean
    payerName?: boolean
    referenceNumber?: boolean
    amount?: boolean
    bank?: boolean
    receiptDate?: boolean
    createdAt?: boolean
    plot?: boolean | PlotDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["payment"]>

  export type PaymentSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    plotId?: boolean
    paymentType?: boolean
    payerName?: boolean
    referenceNumber?: boolean
    amount?: boolean
    bank?: boolean
    receiptDate?: boolean
    createdAt?: boolean
    plot?: boolean | PlotDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["payment"]>

  export type PaymentSelectScalar = {
    id?: boolean
    plotId?: boolean
    paymentType?: boolean
    payerName?: boolean
    referenceNumber?: boolean
    amount?: boolean
    bank?: boolean
    receiptDate?: boolean
    createdAt?: boolean
  }

  export type PaymentOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "plotId" | "paymentType" | "payerName" | "referenceNumber" | "amount" | "bank" | "receiptDate" | "createdAt", ExtArgs["result"]["payment"]>
  export type PaymentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    plot?: boolean | PlotDefaultArgs<ExtArgs>
  }
  export type PaymentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    plot?: boolean | PlotDefaultArgs<ExtArgs>
  }
  export type PaymentIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    plot?: boolean | PlotDefaultArgs<ExtArgs>
  }

  export type $PaymentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Payment"
    objects: {
      plot: Prisma.$PlotPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      plotId: string
      paymentType: $Enums.PaymentType
      payerName: string | null
      referenceNumber: string | null
      amount: Prisma.Decimal | null
      bank: string | null
      receiptDate: Date | null
      createdAt: Date
    }, ExtArgs["result"]["payment"]>
    composites: {}
  }

  type PaymentGetPayload<S extends boolean | null | undefined | PaymentDefaultArgs> = $Result.GetResult<Prisma.$PaymentPayload, S>

  type PaymentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PaymentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PaymentCountAggregateInputType | true
    }

  export interface PaymentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Payment'], meta: { name: 'Payment' } }
    /**
     * Find zero or one Payment that matches the filter.
     * @param {PaymentFindUniqueArgs} args - Arguments to find a Payment
     * @example
     * // Get one Payment
     * const payment = await prisma.payment.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PaymentFindUniqueArgs>(args: SelectSubset<T, PaymentFindUniqueArgs<ExtArgs>>): Prisma__PaymentClient<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Payment that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PaymentFindUniqueOrThrowArgs} args - Arguments to find a Payment
     * @example
     * // Get one Payment
     * const payment = await prisma.payment.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PaymentFindUniqueOrThrowArgs>(args: SelectSubset<T, PaymentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PaymentClient<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Payment that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentFindFirstArgs} args - Arguments to find a Payment
     * @example
     * // Get one Payment
     * const payment = await prisma.payment.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PaymentFindFirstArgs>(args?: SelectSubset<T, PaymentFindFirstArgs<ExtArgs>>): Prisma__PaymentClient<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Payment that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentFindFirstOrThrowArgs} args - Arguments to find a Payment
     * @example
     * // Get one Payment
     * const payment = await prisma.payment.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PaymentFindFirstOrThrowArgs>(args?: SelectSubset<T, PaymentFindFirstOrThrowArgs<ExtArgs>>): Prisma__PaymentClient<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Payments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Payments
     * const payments = await prisma.payment.findMany()
     * 
     * // Get first 10 Payments
     * const payments = await prisma.payment.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const paymentWithIdOnly = await prisma.payment.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PaymentFindManyArgs>(args?: SelectSubset<T, PaymentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Payment.
     * @param {PaymentCreateArgs} args - Arguments to create a Payment.
     * @example
     * // Create one Payment
     * const Payment = await prisma.payment.create({
     *   data: {
     *     // ... data to create a Payment
     *   }
     * })
     * 
     */
    create<T extends PaymentCreateArgs>(args: SelectSubset<T, PaymentCreateArgs<ExtArgs>>): Prisma__PaymentClient<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Payments.
     * @param {PaymentCreateManyArgs} args - Arguments to create many Payments.
     * @example
     * // Create many Payments
     * const payment = await prisma.payment.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PaymentCreateManyArgs>(args?: SelectSubset<T, PaymentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Payments and returns the data saved in the database.
     * @param {PaymentCreateManyAndReturnArgs} args - Arguments to create many Payments.
     * @example
     * // Create many Payments
     * const payment = await prisma.payment.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Payments and only return the `id`
     * const paymentWithIdOnly = await prisma.payment.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PaymentCreateManyAndReturnArgs>(args?: SelectSubset<T, PaymentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Payment.
     * @param {PaymentDeleteArgs} args - Arguments to delete one Payment.
     * @example
     * // Delete one Payment
     * const Payment = await prisma.payment.delete({
     *   where: {
     *     // ... filter to delete one Payment
     *   }
     * })
     * 
     */
    delete<T extends PaymentDeleteArgs>(args: SelectSubset<T, PaymentDeleteArgs<ExtArgs>>): Prisma__PaymentClient<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Payment.
     * @param {PaymentUpdateArgs} args - Arguments to update one Payment.
     * @example
     * // Update one Payment
     * const payment = await prisma.payment.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PaymentUpdateArgs>(args: SelectSubset<T, PaymentUpdateArgs<ExtArgs>>): Prisma__PaymentClient<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Payments.
     * @param {PaymentDeleteManyArgs} args - Arguments to filter Payments to delete.
     * @example
     * // Delete a few Payments
     * const { count } = await prisma.payment.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PaymentDeleteManyArgs>(args?: SelectSubset<T, PaymentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Payments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Payments
     * const payment = await prisma.payment.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PaymentUpdateManyArgs>(args: SelectSubset<T, PaymentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Payments and returns the data updated in the database.
     * @param {PaymentUpdateManyAndReturnArgs} args - Arguments to update many Payments.
     * @example
     * // Update many Payments
     * const payment = await prisma.payment.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Payments and only return the `id`
     * const paymentWithIdOnly = await prisma.payment.updateManyAndReturn({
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
    updateManyAndReturn<T extends PaymentUpdateManyAndReturnArgs>(args: SelectSubset<T, PaymentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Payment.
     * @param {PaymentUpsertArgs} args - Arguments to update or create a Payment.
     * @example
     * // Update or create a Payment
     * const payment = await prisma.payment.upsert({
     *   create: {
     *     // ... data to create a Payment
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Payment we want to update
     *   }
     * })
     */
    upsert<T extends PaymentUpsertArgs>(args: SelectSubset<T, PaymentUpsertArgs<ExtArgs>>): Prisma__PaymentClient<$Result.GetResult<Prisma.$PaymentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Payments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentCountArgs} args - Arguments to filter Payments to count.
     * @example
     * // Count the number of Payments
     * const count = await prisma.payment.count({
     *   where: {
     *     // ... the filter for the Payments we want to count
     *   }
     * })
    **/
    count<T extends PaymentCountArgs>(
      args?: Subset<T, PaymentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PaymentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Payment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends PaymentAggregateArgs>(args: Subset<T, PaymentAggregateArgs>): Prisma.PrismaPromise<GetPaymentAggregateType<T>>

    /**
     * Group by Payment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PaymentGroupByArgs} args - Group by arguments.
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
      T extends PaymentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PaymentGroupByArgs['orderBy'] }
        : { orderBy?: PaymentGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, PaymentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPaymentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Payment model
   */
  readonly fields: PaymentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Payment.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PaymentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    plot<T extends PlotDefaultArgs<ExtArgs> = {}>(args?: Subset<T, PlotDefaultArgs<ExtArgs>>): Prisma__PlotClient<$Result.GetResult<Prisma.$PlotPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the Payment model
   */
  interface PaymentFieldRefs {
    readonly id: FieldRef<"Payment", 'String'>
    readonly plotId: FieldRef<"Payment", 'String'>
    readonly paymentType: FieldRef<"Payment", 'PaymentType'>
    readonly payerName: FieldRef<"Payment", 'String'>
    readonly referenceNumber: FieldRef<"Payment", 'String'>
    readonly amount: FieldRef<"Payment", 'Decimal'>
    readonly bank: FieldRef<"Payment", 'String'>
    readonly receiptDate: FieldRef<"Payment", 'DateTime'>
    readonly createdAt: FieldRef<"Payment", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Payment findUnique
   */
  export type PaymentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Payment
     */
    omit?: PaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
    /**
     * Filter, which Payment to fetch.
     */
    where: PaymentWhereUniqueInput
  }

  /**
   * Payment findUniqueOrThrow
   */
  export type PaymentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Payment
     */
    omit?: PaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
    /**
     * Filter, which Payment to fetch.
     */
    where: PaymentWhereUniqueInput
  }

  /**
   * Payment findFirst
   */
  export type PaymentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Payment
     */
    omit?: PaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
    /**
     * Filter, which Payment to fetch.
     */
    where?: PaymentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Payments to fetch.
     */
    orderBy?: PaymentOrderByWithRelationInput | PaymentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Payments.
     */
    cursor?: PaymentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Payments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Payments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Payments.
     */
    distinct?: PaymentScalarFieldEnum | PaymentScalarFieldEnum[]
  }

  /**
   * Payment findFirstOrThrow
   */
  export type PaymentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Payment
     */
    omit?: PaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
    /**
     * Filter, which Payment to fetch.
     */
    where?: PaymentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Payments to fetch.
     */
    orderBy?: PaymentOrderByWithRelationInput | PaymentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Payments.
     */
    cursor?: PaymentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Payments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Payments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Payments.
     */
    distinct?: PaymentScalarFieldEnum | PaymentScalarFieldEnum[]
  }

  /**
   * Payment findMany
   */
  export type PaymentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Payment
     */
    omit?: PaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
    /**
     * Filter, which Payments to fetch.
     */
    where?: PaymentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Payments to fetch.
     */
    orderBy?: PaymentOrderByWithRelationInput | PaymentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Payments.
     */
    cursor?: PaymentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Payments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Payments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Payments.
     */
    distinct?: PaymentScalarFieldEnum | PaymentScalarFieldEnum[]
  }

  /**
   * Payment create
   */
  export type PaymentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Payment
     */
    omit?: PaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
    /**
     * The data needed to create a Payment.
     */
    data: XOR<PaymentCreateInput, PaymentUncheckedCreateInput>
  }

  /**
   * Payment createMany
   */
  export type PaymentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Payments.
     */
    data: PaymentCreateManyInput | PaymentCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Payment createManyAndReturn
   */
  export type PaymentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Payment
     */
    omit?: PaymentOmit<ExtArgs> | null
    /**
     * The data used to create many Payments.
     */
    data: PaymentCreateManyInput | PaymentCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Payment update
   */
  export type PaymentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Payment
     */
    omit?: PaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
    /**
     * The data needed to update a Payment.
     */
    data: XOR<PaymentUpdateInput, PaymentUncheckedUpdateInput>
    /**
     * Choose, which Payment to update.
     */
    where: PaymentWhereUniqueInput
  }

  /**
   * Payment updateMany
   */
  export type PaymentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Payments.
     */
    data: XOR<PaymentUpdateManyMutationInput, PaymentUncheckedUpdateManyInput>
    /**
     * Filter which Payments to update
     */
    where?: PaymentWhereInput
    /**
     * Limit how many Payments to update.
     */
    limit?: number
  }

  /**
   * Payment updateManyAndReturn
   */
  export type PaymentUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Payment
     */
    omit?: PaymentOmit<ExtArgs> | null
    /**
     * The data used to update Payments.
     */
    data: XOR<PaymentUpdateManyMutationInput, PaymentUncheckedUpdateManyInput>
    /**
     * Filter which Payments to update
     */
    where?: PaymentWhereInput
    /**
     * Limit how many Payments to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Payment upsert
   */
  export type PaymentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Payment
     */
    omit?: PaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
    /**
     * The filter to search for the Payment to update in case it exists.
     */
    where: PaymentWhereUniqueInput
    /**
     * In case the Payment found by the `where` argument doesn't exist, create a new Payment with this data.
     */
    create: XOR<PaymentCreateInput, PaymentUncheckedCreateInput>
    /**
     * In case the Payment was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PaymentUpdateInput, PaymentUncheckedUpdateInput>
  }

  /**
   * Payment delete
   */
  export type PaymentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Payment
     */
    omit?: PaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
    /**
     * Filter which Payment to delete.
     */
    where: PaymentWhereUniqueInput
  }

  /**
   * Payment deleteMany
   */
  export type PaymentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Payments to delete
     */
    where?: PaymentWhereInput
    /**
     * Limit how many Payments to delete.
     */
    limit?: number
  }

  /**
   * Payment without action
   */
  export type PaymentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Payment
     */
    select?: PaymentSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Payment
     */
    omit?: PaymentOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PaymentInclude<ExtArgs> | null
  }


  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserMinAggregateOutputType = {
    id: string | null
    username: string | null
    email: string | null
    passwordHash: string | null
    role: $Enums.UserRole | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: string | null
    username: string | null
    email: string | null
    passwordHash: string | null
    role: $Enums.UserRole | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    username: number
    email: number
    passwordHash: number
    role: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type UserMinAggregateInputType = {
    id?: true
    username?: true
    email?: true
    passwordHash?: true
    role?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    username?: true
    email?: true
    passwordHash?: true
    role?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    username?: true
    email?: true
    passwordHash?: true
    role?: true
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
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: string
    username: string
    email: string
    passwordHash: string
    role: $Enums.UserRole
    createdAt: Date
    updatedAt: Date
    _count: UserCountAggregateOutputType | null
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
    passwordHash?: boolean
    role?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    auditLogs?: boolean | User$auditLogsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    username?: boolean
    email?: boolean
    passwordHash?: boolean
    role?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    username?: boolean
    email?: boolean
    passwordHash?: boolean
    role?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    username?: boolean
    email?: boolean
    passwordHash?: boolean
    role?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "username" | "email" | "passwordHash" | "role" | "createdAt" | "updatedAt", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    auditLogs?: boolean | User$auditLogsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      auditLogs: Prisma.$AuditLogPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      username: string
      email: string
      passwordHash: string
      role: $Enums.UserRole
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
    auditLogs<T extends User$auditLogsArgs<ExtArgs> = {}>(args?: Subset<T, User$auditLogsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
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
    readonly id: FieldRef<"User", 'String'>
    readonly username: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly passwordHash: FieldRef<"User", 'String'>
    readonly role: FieldRef<"User", 'UserRole'>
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
   * User.auditLogs
   */
  export type User$auditLogsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    where?: AuditLogWhereInput
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    cursor?: AuditLogWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AuditLogScalarFieldEnum | AuditLogScalarFieldEnum[]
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
   * Model AuditLog
   */

  export type AggregateAuditLog = {
    _count: AuditLogCountAggregateOutputType | null
    _min: AuditLogMinAggregateOutputType | null
    _max: AuditLogMaxAggregateOutputType | null
  }

  export type AuditLogMinAggregateOutputType = {
    id: string | null
    userId: string | null
    action: string | null
    tableName: string | null
    recordId: string | null
    createdAt: Date | null
  }

  export type AuditLogMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    action: string | null
    tableName: string | null
    recordId: string | null
    createdAt: Date | null
  }

  export type AuditLogCountAggregateOutputType = {
    id: number
    userId: number
    action: number
    tableName: number
    recordId: number
    details: number
    createdAt: number
    _all: number
  }


  export type AuditLogMinAggregateInputType = {
    id?: true
    userId?: true
    action?: true
    tableName?: true
    recordId?: true
    createdAt?: true
  }

  export type AuditLogMaxAggregateInputType = {
    id?: true
    userId?: true
    action?: true
    tableName?: true
    recordId?: true
    createdAt?: true
  }

  export type AuditLogCountAggregateInputType = {
    id?: true
    userId?: true
    action?: true
    tableName?: true
    recordId?: true
    details?: true
    createdAt?: true
    _all?: true
  }

  export type AuditLogAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AuditLog to aggregate.
     */
    where?: AuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditLogs to fetch.
     */
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AuditLogs
    **/
    _count?: true | AuditLogCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AuditLogMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AuditLogMaxAggregateInputType
  }

  export type GetAuditLogAggregateType<T extends AuditLogAggregateArgs> = {
        [P in keyof T & keyof AggregateAuditLog]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAuditLog[P]>
      : GetScalarType<T[P], AggregateAuditLog[P]>
  }




  export type AuditLogGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AuditLogWhereInput
    orderBy?: AuditLogOrderByWithAggregationInput | AuditLogOrderByWithAggregationInput[]
    by: AuditLogScalarFieldEnum[] | AuditLogScalarFieldEnum
    having?: AuditLogScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AuditLogCountAggregateInputType | true
    _min?: AuditLogMinAggregateInputType
    _max?: AuditLogMaxAggregateInputType
  }

  export type AuditLogGroupByOutputType = {
    id: string
    userId: string | null
    action: string
    tableName: string
    recordId: string
    details: JsonValue | null
    createdAt: Date
    _count: AuditLogCountAggregateOutputType | null
    _min: AuditLogMinAggregateOutputType | null
    _max: AuditLogMaxAggregateOutputType | null
  }

  type GetAuditLogGroupByPayload<T extends AuditLogGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AuditLogGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AuditLogGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AuditLogGroupByOutputType[P]>
            : GetScalarType<T[P], AuditLogGroupByOutputType[P]>
        }
      >
    >


  export type AuditLogSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    action?: boolean
    tableName?: boolean
    recordId?: boolean
    details?: boolean
    createdAt?: boolean
    user?: boolean | AuditLog$userArgs<ExtArgs>
    plot?: boolean | AuditLog$plotArgs<ExtArgs>
  }, ExtArgs["result"]["auditLog"]>

  export type AuditLogSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    action?: boolean
    tableName?: boolean
    recordId?: boolean
    details?: boolean
    createdAt?: boolean
    user?: boolean | AuditLog$userArgs<ExtArgs>
    plot?: boolean | AuditLog$plotArgs<ExtArgs>
  }, ExtArgs["result"]["auditLog"]>

  export type AuditLogSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    action?: boolean
    tableName?: boolean
    recordId?: boolean
    details?: boolean
    createdAt?: boolean
    user?: boolean | AuditLog$userArgs<ExtArgs>
    plot?: boolean | AuditLog$plotArgs<ExtArgs>
  }, ExtArgs["result"]["auditLog"]>

  export type AuditLogSelectScalar = {
    id?: boolean
    userId?: boolean
    action?: boolean
    tableName?: boolean
    recordId?: boolean
    details?: boolean
    createdAt?: boolean
  }

  export type AuditLogOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "action" | "tableName" | "recordId" | "details" | "createdAt", ExtArgs["result"]["auditLog"]>
  export type AuditLogInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | AuditLog$userArgs<ExtArgs>
    plot?: boolean | AuditLog$plotArgs<ExtArgs>
  }
  export type AuditLogIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | AuditLog$userArgs<ExtArgs>
    plot?: boolean | AuditLog$plotArgs<ExtArgs>
  }
  export type AuditLogIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | AuditLog$userArgs<ExtArgs>
    plot?: boolean | AuditLog$plotArgs<ExtArgs>
  }

  export type $AuditLogPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AuditLog"
    objects: {
      user: Prisma.$UserPayload<ExtArgs> | null
      plot: Prisma.$PlotPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string | null
      action: string
      tableName: string
      recordId: string
      details: Prisma.JsonValue | null
      createdAt: Date
    }, ExtArgs["result"]["auditLog"]>
    composites: {}
  }

  type AuditLogGetPayload<S extends boolean | null | undefined | AuditLogDefaultArgs> = $Result.GetResult<Prisma.$AuditLogPayload, S>

  type AuditLogCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AuditLogFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AuditLogCountAggregateInputType | true
    }

  export interface AuditLogDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AuditLog'], meta: { name: 'AuditLog' } }
    /**
     * Find zero or one AuditLog that matches the filter.
     * @param {AuditLogFindUniqueArgs} args - Arguments to find a AuditLog
     * @example
     * // Get one AuditLog
     * const auditLog = await prisma.auditLog.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AuditLogFindUniqueArgs>(args: SelectSubset<T, AuditLogFindUniqueArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one AuditLog that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AuditLogFindUniqueOrThrowArgs} args - Arguments to find a AuditLog
     * @example
     * // Get one AuditLog
     * const auditLog = await prisma.auditLog.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AuditLogFindUniqueOrThrowArgs>(args: SelectSubset<T, AuditLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AuditLog that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogFindFirstArgs} args - Arguments to find a AuditLog
     * @example
     * // Get one AuditLog
     * const auditLog = await prisma.auditLog.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AuditLogFindFirstArgs>(args?: SelectSubset<T, AuditLogFindFirstArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AuditLog that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogFindFirstOrThrowArgs} args - Arguments to find a AuditLog
     * @example
     * // Get one AuditLog
     * const auditLog = await prisma.auditLog.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AuditLogFindFirstOrThrowArgs>(args?: SelectSubset<T, AuditLogFindFirstOrThrowArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more AuditLogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AuditLogs
     * const auditLogs = await prisma.auditLog.findMany()
     * 
     * // Get first 10 AuditLogs
     * const auditLogs = await prisma.auditLog.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const auditLogWithIdOnly = await prisma.auditLog.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AuditLogFindManyArgs>(args?: SelectSubset<T, AuditLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a AuditLog.
     * @param {AuditLogCreateArgs} args - Arguments to create a AuditLog.
     * @example
     * // Create one AuditLog
     * const AuditLog = await prisma.auditLog.create({
     *   data: {
     *     // ... data to create a AuditLog
     *   }
     * })
     * 
     */
    create<T extends AuditLogCreateArgs>(args: SelectSubset<T, AuditLogCreateArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many AuditLogs.
     * @param {AuditLogCreateManyArgs} args - Arguments to create many AuditLogs.
     * @example
     * // Create many AuditLogs
     * const auditLog = await prisma.auditLog.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AuditLogCreateManyArgs>(args?: SelectSubset<T, AuditLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AuditLogs and returns the data saved in the database.
     * @param {AuditLogCreateManyAndReturnArgs} args - Arguments to create many AuditLogs.
     * @example
     * // Create many AuditLogs
     * const auditLog = await prisma.auditLog.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AuditLogs and only return the `id`
     * const auditLogWithIdOnly = await prisma.auditLog.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AuditLogCreateManyAndReturnArgs>(args?: SelectSubset<T, AuditLogCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a AuditLog.
     * @param {AuditLogDeleteArgs} args - Arguments to delete one AuditLog.
     * @example
     * // Delete one AuditLog
     * const AuditLog = await prisma.auditLog.delete({
     *   where: {
     *     // ... filter to delete one AuditLog
     *   }
     * })
     * 
     */
    delete<T extends AuditLogDeleteArgs>(args: SelectSubset<T, AuditLogDeleteArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one AuditLog.
     * @param {AuditLogUpdateArgs} args - Arguments to update one AuditLog.
     * @example
     * // Update one AuditLog
     * const auditLog = await prisma.auditLog.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AuditLogUpdateArgs>(args: SelectSubset<T, AuditLogUpdateArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more AuditLogs.
     * @param {AuditLogDeleteManyArgs} args - Arguments to filter AuditLogs to delete.
     * @example
     * // Delete a few AuditLogs
     * const { count } = await prisma.auditLog.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AuditLogDeleteManyArgs>(args?: SelectSubset<T, AuditLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AuditLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AuditLogs
     * const auditLog = await prisma.auditLog.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AuditLogUpdateManyArgs>(args: SelectSubset<T, AuditLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AuditLogs and returns the data updated in the database.
     * @param {AuditLogUpdateManyAndReturnArgs} args - Arguments to update many AuditLogs.
     * @example
     * // Update many AuditLogs
     * const auditLog = await prisma.auditLog.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more AuditLogs and only return the `id`
     * const auditLogWithIdOnly = await prisma.auditLog.updateManyAndReturn({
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
    updateManyAndReturn<T extends AuditLogUpdateManyAndReturnArgs>(args: SelectSubset<T, AuditLogUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one AuditLog.
     * @param {AuditLogUpsertArgs} args - Arguments to update or create a AuditLog.
     * @example
     * // Update or create a AuditLog
     * const auditLog = await prisma.auditLog.upsert({
     *   create: {
     *     // ... data to create a AuditLog
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AuditLog we want to update
     *   }
     * })
     */
    upsert<T extends AuditLogUpsertArgs>(args: SelectSubset<T, AuditLogUpsertArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of AuditLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogCountArgs} args - Arguments to filter AuditLogs to count.
     * @example
     * // Count the number of AuditLogs
     * const count = await prisma.auditLog.count({
     *   where: {
     *     // ... the filter for the AuditLogs we want to count
     *   }
     * })
    **/
    count<T extends AuditLogCountArgs>(
      args?: Subset<T, AuditLogCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AuditLogCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AuditLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AuditLogAggregateArgs>(args: Subset<T, AuditLogAggregateArgs>): Prisma.PrismaPromise<GetAuditLogAggregateType<T>>

    /**
     * Group by AuditLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogGroupByArgs} args - Group by arguments.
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
      T extends AuditLogGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AuditLogGroupByArgs['orderBy'] }
        : { orderBy?: AuditLogGroupByArgs['orderBy'] },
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
    >(args: SubsetIntersection<T, AuditLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAuditLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AuditLog model
   */
  readonly fields: AuditLogFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AuditLog.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AuditLogClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends AuditLog$userArgs<ExtArgs> = {}>(args?: Subset<T, AuditLog$userArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    plot<T extends AuditLog$plotArgs<ExtArgs> = {}>(args?: Subset<T, AuditLog$plotArgs<ExtArgs>>): Prisma__PlotClient<$Result.GetResult<Prisma.$PlotPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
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
   * Fields of the AuditLog model
   */
  interface AuditLogFieldRefs {
    readonly id: FieldRef<"AuditLog", 'String'>
    readonly userId: FieldRef<"AuditLog", 'String'>
    readonly action: FieldRef<"AuditLog", 'String'>
    readonly tableName: FieldRef<"AuditLog", 'String'>
    readonly recordId: FieldRef<"AuditLog", 'String'>
    readonly details: FieldRef<"AuditLog", 'Json'>
    readonly createdAt: FieldRef<"AuditLog", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AuditLog findUnique
   */
  export type AuditLogFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * Filter, which AuditLog to fetch.
     */
    where: AuditLogWhereUniqueInput
  }

  /**
   * AuditLog findUniqueOrThrow
   */
  export type AuditLogFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * Filter, which AuditLog to fetch.
     */
    where: AuditLogWhereUniqueInput
  }

  /**
   * AuditLog findFirst
   */
  export type AuditLogFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * Filter, which AuditLog to fetch.
     */
    where?: AuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditLogs to fetch.
     */
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AuditLogs.
     */
    cursor?: AuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AuditLogs.
     */
    distinct?: AuditLogScalarFieldEnum | AuditLogScalarFieldEnum[]
  }

  /**
   * AuditLog findFirstOrThrow
   */
  export type AuditLogFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * Filter, which AuditLog to fetch.
     */
    where?: AuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditLogs to fetch.
     */
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AuditLogs.
     */
    cursor?: AuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AuditLogs.
     */
    distinct?: AuditLogScalarFieldEnum | AuditLogScalarFieldEnum[]
  }

  /**
   * AuditLog findMany
   */
  export type AuditLogFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * Filter, which AuditLogs to fetch.
     */
    where?: AuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditLogs to fetch.
     */
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AuditLogs.
     */
    cursor?: AuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AuditLogs.
     */
    distinct?: AuditLogScalarFieldEnum | AuditLogScalarFieldEnum[]
  }

  /**
   * AuditLog create
   */
  export type AuditLogCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * The data needed to create a AuditLog.
     */
    data: XOR<AuditLogCreateInput, AuditLogUncheckedCreateInput>
  }

  /**
   * AuditLog createMany
   */
  export type AuditLogCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AuditLogs.
     */
    data: AuditLogCreateManyInput | AuditLogCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AuditLog createManyAndReturn
   */
  export type AuditLogCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * The data used to create many AuditLogs.
     */
    data: AuditLogCreateManyInput | AuditLogCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * AuditLog update
   */
  export type AuditLogUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * The data needed to update a AuditLog.
     */
    data: XOR<AuditLogUpdateInput, AuditLogUncheckedUpdateInput>
    /**
     * Choose, which AuditLog to update.
     */
    where: AuditLogWhereUniqueInput
  }

  /**
   * AuditLog updateMany
   */
  export type AuditLogUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AuditLogs.
     */
    data: XOR<AuditLogUpdateManyMutationInput, AuditLogUncheckedUpdateManyInput>
    /**
     * Filter which AuditLogs to update
     */
    where?: AuditLogWhereInput
    /**
     * Limit how many AuditLogs to update.
     */
    limit?: number
  }

  /**
   * AuditLog updateManyAndReturn
   */
  export type AuditLogUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * The data used to update AuditLogs.
     */
    data: XOR<AuditLogUpdateManyMutationInput, AuditLogUncheckedUpdateManyInput>
    /**
     * Filter which AuditLogs to update
     */
    where?: AuditLogWhereInput
    /**
     * Limit how many AuditLogs to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * AuditLog upsert
   */
  export type AuditLogUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * The filter to search for the AuditLog to update in case it exists.
     */
    where: AuditLogWhereUniqueInput
    /**
     * In case the AuditLog found by the `where` argument doesn't exist, create a new AuditLog with this data.
     */
    create: XOR<AuditLogCreateInput, AuditLogUncheckedCreateInput>
    /**
     * In case the AuditLog was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AuditLogUpdateInput, AuditLogUncheckedUpdateInput>
  }

  /**
   * AuditLog delete
   */
  export type AuditLogDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * Filter which AuditLog to delete.
     */
    where: AuditLogWhereUniqueInput
  }

  /**
   * AuditLog deleteMany
   */
  export type AuditLogDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AuditLogs to delete
     */
    where?: AuditLogWhereInput
    /**
     * Limit how many AuditLogs to delete.
     */
    limit?: number
  }

  /**
   * AuditLog.user
   */
  export type AuditLog$userArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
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
    where?: UserWhereInput
  }

  /**
   * AuditLog.plot
   */
  export type AuditLog$plotArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Plot
     */
    select?: PlotSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Plot
     */
    omit?: PlotOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PlotInclude<ExtArgs> | null
    where?: PlotWhereInput
  }

  /**
   * AuditLog without action
   */
  export type AuditLogDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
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


  export const PlotScalarFieldEnum: {
    id: 'id',
    serialNumber: 'serialNumber',
    plotNumber: 'plotNumber',
    plotArea: 'plotArea',
    surveyNumber: 'surveyNumber',
    venture: 'venture',
    plotStatus: 'plotStatus',
    lrsStatus: 'lrsStatus',
    fencingStatus: 'fencingStatus',
    digitalSurvey: 'digitalSurvey',
    description: 'description',
    remarks: 'remarks',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type PlotScalarFieldEnum = (typeof PlotScalarFieldEnum)[keyof typeof PlotScalarFieldEnum]


  export const PlotImageScalarFieldEnum: {
    id: 'id',
    plotId: 'plotId',
    fileName: 'fileName',
    mimeType: 'mimeType',
    data: 'data',
    fileSize: 'fileSize',
    createdAt: 'createdAt'
  };

  export type PlotImageScalarFieldEnum = (typeof PlotImageScalarFieldEnum)[keyof typeof PlotImageScalarFieldEnum]


  export const OwnerScalarFieldEnum: {
    id: 'id',
    plotId: 'plotId',
    ownerName: 'ownerName',
    ownerMobile: 'ownerMobile',
    residentOf: 'residentOf',
    representedBy: 'representedBy',
    representativeMobile: 'representativeMobile',
    relationWithOwner: 'relationWithOwner'
  };

  export type OwnerScalarFieldEnum = (typeof OwnerScalarFieldEnum)[keyof typeof OwnerScalarFieldEnum]


  export const SaleInfoScalarFieldEnum: {
    id: 'id',
    plotId: 'plotId',
    saleDeedNumber: 'saleDeedNumber',
    saleDeedDate: 'saleDeedDate',
    registrationOffice: 'registrationOffice',
    registeredAtSro: 'registeredAtSro',
    saleCount: 'saleCount'
  };

  export type SaleInfoScalarFieldEnum = (typeof SaleInfoScalarFieldEnum)[keyof typeof SaleInfoScalarFieldEnum]


  export const PaymentScalarFieldEnum: {
    id: 'id',
    plotId: 'plotId',
    paymentType: 'paymentType',
    payerName: 'payerName',
    referenceNumber: 'referenceNumber',
    amount: 'amount',
    bank: 'bank',
    receiptDate: 'receiptDate',
    createdAt: 'createdAt'
  };

  export type PaymentScalarFieldEnum = (typeof PaymentScalarFieldEnum)[keyof typeof PaymentScalarFieldEnum]


  export const UserScalarFieldEnum: {
    id: 'id',
    username: 'username',
    email: 'email',
    passwordHash: 'passwordHash',
    role: 'role',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const AuditLogScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    action: 'action',
    tableName: 'tableName',
    recordId: 'recordId',
    details: 'details',
    createdAt: 'createdAt'
  };

  export type AuditLogScalarFieldEnum = (typeof AuditLogScalarFieldEnum)[keyof typeof AuditLogScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullableJsonNullValueInput: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull
  };

  export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput]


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


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Bytes'
   */
  export type BytesFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Bytes'>
    


  /**
   * Reference to a field of type 'Bytes[]'
   */
  export type ListBytesFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Bytes[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'PaymentType'
   */
  export type EnumPaymentTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PaymentType'>
    


  /**
   * Reference to a field of type 'PaymentType[]'
   */
  export type ListEnumPaymentTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PaymentType[]'>
    


  /**
   * Reference to a field of type 'Decimal'
   */
  export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>
    


  /**
   * Reference to a field of type 'Decimal[]'
   */
  export type ListDecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal[]'>
    


  /**
   * Reference to a field of type 'UserRole'
   */
  export type EnumUserRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserRole'>
    


  /**
   * Reference to a field of type 'UserRole[]'
   */
  export type ListEnumUserRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserRole[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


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


  export type PlotWhereInput = {
    AND?: PlotWhereInput | PlotWhereInput[]
    OR?: PlotWhereInput[]
    NOT?: PlotWhereInput | PlotWhereInput[]
    id?: StringFilter<"Plot"> | string
    serialNumber?: StringFilter<"Plot"> | string
    plotNumber?: StringFilter<"Plot"> | string
    plotArea?: StringNullableFilter<"Plot"> | string | null
    surveyNumber?: StringNullableFilter<"Plot"> | string | null
    venture?: StringNullableFilter<"Plot"> | string | null
    plotStatus?: StringNullableFilter<"Plot"> | string | null
    lrsStatus?: StringNullableFilter<"Plot"> | string | null
    fencingStatus?: StringNullableFilter<"Plot"> | string | null
    digitalSurvey?: StringNullableFilter<"Plot"> | string | null
    description?: StringNullableFilter<"Plot"> | string | null
    remarks?: StringNullableFilter<"Plot"> | string | null
    createdAt?: DateTimeFilter<"Plot"> | Date | string
    updatedAt?: DateTimeFilter<"Plot"> | Date | string
    owner?: XOR<OwnerNullableScalarRelationFilter, OwnerWhereInput> | null
    saleInfo?: XOR<SaleInfoNullableScalarRelationFilter, SaleInfoWhereInput> | null
    payments?: PaymentListRelationFilter
    images?: PlotImageListRelationFilter
    auditLogs?: AuditLogListRelationFilter
  }

  export type PlotOrderByWithRelationInput = {
    id?: SortOrder
    serialNumber?: SortOrder
    plotNumber?: SortOrder
    plotArea?: SortOrderInput | SortOrder
    surveyNumber?: SortOrderInput | SortOrder
    venture?: SortOrderInput | SortOrder
    plotStatus?: SortOrderInput | SortOrder
    lrsStatus?: SortOrderInput | SortOrder
    fencingStatus?: SortOrderInput | SortOrder
    digitalSurvey?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    remarks?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    owner?: OwnerOrderByWithRelationInput
    saleInfo?: SaleInfoOrderByWithRelationInput
    payments?: PaymentOrderByRelationAggregateInput
    images?: PlotImageOrderByRelationAggregateInput
    auditLogs?: AuditLogOrderByRelationAggregateInput
  }

  export type PlotWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    serialNumber?: string
    AND?: PlotWhereInput | PlotWhereInput[]
    OR?: PlotWhereInput[]
    NOT?: PlotWhereInput | PlotWhereInput[]
    plotNumber?: StringFilter<"Plot"> | string
    plotArea?: StringNullableFilter<"Plot"> | string | null
    surveyNumber?: StringNullableFilter<"Plot"> | string | null
    venture?: StringNullableFilter<"Plot"> | string | null
    plotStatus?: StringNullableFilter<"Plot"> | string | null
    lrsStatus?: StringNullableFilter<"Plot"> | string | null
    fencingStatus?: StringNullableFilter<"Plot"> | string | null
    digitalSurvey?: StringNullableFilter<"Plot"> | string | null
    description?: StringNullableFilter<"Plot"> | string | null
    remarks?: StringNullableFilter<"Plot"> | string | null
    createdAt?: DateTimeFilter<"Plot"> | Date | string
    updatedAt?: DateTimeFilter<"Plot"> | Date | string
    owner?: XOR<OwnerNullableScalarRelationFilter, OwnerWhereInput> | null
    saleInfo?: XOR<SaleInfoNullableScalarRelationFilter, SaleInfoWhereInput> | null
    payments?: PaymentListRelationFilter
    images?: PlotImageListRelationFilter
    auditLogs?: AuditLogListRelationFilter
  }, "id" | "serialNumber">

  export type PlotOrderByWithAggregationInput = {
    id?: SortOrder
    serialNumber?: SortOrder
    plotNumber?: SortOrder
    plotArea?: SortOrderInput | SortOrder
    surveyNumber?: SortOrderInput | SortOrder
    venture?: SortOrderInput | SortOrder
    plotStatus?: SortOrderInput | SortOrder
    lrsStatus?: SortOrderInput | SortOrder
    fencingStatus?: SortOrderInput | SortOrder
    digitalSurvey?: SortOrderInput | SortOrder
    description?: SortOrderInput | SortOrder
    remarks?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: PlotCountOrderByAggregateInput
    _max?: PlotMaxOrderByAggregateInput
    _min?: PlotMinOrderByAggregateInput
  }

  export type PlotScalarWhereWithAggregatesInput = {
    AND?: PlotScalarWhereWithAggregatesInput | PlotScalarWhereWithAggregatesInput[]
    OR?: PlotScalarWhereWithAggregatesInput[]
    NOT?: PlotScalarWhereWithAggregatesInput | PlotScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Plot"> | string
    serialNumber?: StringWithAggregatesFilter<"Plot"> | string
    plotNumber?: StringWithAggregatesFilter<"Plot"> | string
    plotArea?: StringNullableWithAggregatesFilter<"Plot"> | string | null
    surveyNumber?: StringNullableWithAggregatesFilter<"Plot"> | string | null
    venture?: StringNullableWithAggregatesFilter<"Plot"> | string | null
    plotStatus?: StringNullableWithAggregatesFilter<"Plot"> | string | null
    lrsStatus?: StringNullableWithAggregatesFilter<"Plot"> | string | null
    fencingStatus?: StringNullableWithAggregatesFilter<"Plot"> | string | null
    digitalSurvey?: StringNullableWithAggregatesFilter<"Plot"> | string | null
    description?: StringNullableWithAggregatesFilter<"Plot"> | string | null
    remarks?: StringNullableWithAggregatesFilter<"Plot"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Plot"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Plot"> | Date | string
  }

  export type PlotImageWhereInput = {
    AND?: PlotImageWhereInput | PlotImageWhereInput[]
    OR?: PlotImageWhereInput[]
    NOT?: PlotImageWhereInput | PlotImageWhereInput[]
    id?: StringFilter<"PlotImage"> | string
    plotId?: StringFilter<"PlotImage"> | string
    fileName?: StringFilter<"PlotImage"> | string
    mimeType?: StringFilter<"PlotImage"> | string
    data?: BytesFilter<"PlotImage"> | Bytes
    fileSize?: IntFilter<"PlotImage"> | number
    createdAt?: DateTimeFilter<"PlotImage"> | Date | string
    plot?: XOR<PlotScalarRelationFilter, PlotWhereInput>
  }

  export type PlotImageOrderByWithRelationInput = {
    id?: SortOrder
    plotId?: SortOrder
    fileName?: SortOrder
    mimeType?: SortOrder
    data?: SortOrder
    fileSize?: SortOrder
    createdAt?: SortOrder
    plot?: PlotOrderByWithRelationInput
  }

  export type PlotImageWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: PlotImageWhereInput | PlotImageWhereInput[]
    OR?: PlotImageWhereInput[]
    NOT?: PlotImageWhereInput | PlotImageWhereInput[]
    plotId?: StringFilter<"PlotImage"> | string
    fileName?: StringFilter<"PlotImage"> | string
    mimeType?: StringFilter<"PlotImage"> | string
    data?: BytesFilter<"PlotImage"> | Bytes
    fileSize?: IntFilter<"PlotImage"> | number
    createdAt?: DateTimeFilter<"PlotImage"> | Date | string
    plot?: XOR<PlotScalarRelationFilter, PlotWhereInput>
  }, "id">

  export type PlotImageOrderByWithAggregationInput = {
    id?: SortOrder
    plotId?: SortOrder
    fileName?: SortOrder
    mimeType?: SortOrder
    data?: SortOrder
    fileSize?: SortOrder
    createdAt?: SortOrder
    _count?: PlotImageCountOrderByAggregateInput
    _avg?: PlotImageAvgOrderByAggregateInput
    _max?: PlotImageMaxOrderByAggregateInput
    _min?: PlotImageMinOrderByAggregateInput
    _sum?: PlotImageSumOrderByAggregateInput
  }

  export type PlotImageScalarWhereWithAggregatesInput = {
    AND?: PlotImageScalarWhereWithAggregatesInput | PlotImageScalarWhereWithAggregatesInput[]
    OR?: PlotImageScalarWhereWithAggregatesInput[]
    NOT?: PlotImageScalarWhereWithAggregatesInput | PlotImageScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"PlotImage"> | string
    plotId?: StringWithAggregatesFilter<"PlotImage"> | string
    fileName?: StringWithAggregatesFilter<"PlotImage"> | string
    mimeType?: StringWithAggregatesFilter<"PlotImage"> | string
    data?: BytesWithAggregatesFilter<"PlotImage"> | Bytes
    fileSize?: IntWithAggregatesFilter<"PlotImage"> | number
    createdAt?: DateTimeWithAggregatesFilter<"PlotImage"> | Date | string
  }

  export type OwnerWhereInput = {
    AND?: OwnerWhereInput | OwnerWhereInput[]
    OR?: OwnerWhereInput[]
    NOT?: OwnerWhereInput | OwnerWhereInput[]
    id?: StringFilter<"Owner"> | string
    plotId?: StringFilter<"Owner"> | string
    ownerName?: StringFilter<"Owner"> | string
    ownerMobile?: StringNullableFilter<"Owner"> | string | null
    residentOf?: StringNullableFilter<"Owner"> | string | null
    representedBy?: StringNullableFilter<"Owner"> | string | null
    representativeMobile?: StringNullableFilter<"Owner"> | string | null
    relationWithOwner?: StringNullableFilter<"Owner"> | string | null
    plot?: XOR<PlotScalarRelationFilter, PlotWhereInput>
  }

  export type OwnerOrderByWithRelationInput = {
    id?: SortOrder
    plotId?: SortOrder
    ownerName?: SortOrder
    ownerMobile?: SortOrderInput | SortOrder
    residentOf?: SortOrderInput | SortOrder
    representedBy?: SortOrderInput | SortOrder
    representativeMobile?: SortOrderInput | SortOrder
    relationWithOwner?: SortOrderInput | SortOrder
    plot?: PlotOrderByWithRelationInput
  }

  export type OwnerWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    plotId?: string
    AND?: OwnerWhereInput | OwnerWhereInput[]
    OR?: OwnerWhereInput[]
    NOT?: OwnerWhereInput | OwnerWhereInput[]
    ownerName?: StringFilter<"Owner"> | string
    ownerMobile?: StringNullableFilter<"Owner"> | string | null
    residentOf?: StringNullableFilter<"Owner"> | string | null
    representedBy?: StringNullableFilter<"Owner"> | string | null
    representativeMobile?: StringNullableFilter<"Owner"> | string | null
    relationWithOwner?: StringNullableFilter<"Owner"> | string | null
    plot?: XOR<PlotScalarRelationFilter, PlotWhereInput>
  }, "id" | "plotId">

  export type OwnerOrderByWithAggregationInput = {
    id?: SortOrder
    plotId?: SortOrder
    ownerName?: SortOrder
    ownerMobile?: SortOrderInput | SortOrder
    residentOf?: SortOrderInput | SortOrder
    representedBy?: SortOrderInput | SortOrder
    representativeMobile?: SortOrderInput | SortOrder
    relationWithOwner?: SortOrderInput | SortOrder
    _count?: OwnerCountOrderByAggregateInput
    _max?: OwnerMaxOrderByAggregateInput
    _min?: OwnerMinOrderByAggregateInput
  }

  export type OwnerScalarWhereWithAggregatesInput = {
    AND?: OwnerScalarWhereWithAggregatesInput | OwnerScalarWhereWithAggregatesInput[]
    OR?: OwnerScalarWhereWithAggregatesInput[]
    NOT?: OwnerScalarWhereWithAggregatesInput | OwnerScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Owner"> | string
    plotId?: StringWithAggregatesFilter<"Owner"> | string
    ownerName?: StringWithAggregatesFilter<"Owner"> | string
    ownerMobile?: StringNullableWithAggregatesFilter<"Owner"> | string | null
    residentOf?: StringNullableWithAggregatesFilter<"Owner"> | string | null
    representedBy?: StringNullableWithAggregatesFilter<"Owner"> | string | null
    representativeMobile?: StringNullableWithAggregatesFilter<"Owner"> | string | null
    relationWithOwner?: StringNullableWithAggregatesFilter<"Owner"> | string | null
  }

  export type SaleInfoWhereInput = {
    AND?: SaleInfoWhereInput | SaleInfoWhereInput[]
    OR?: SaleInfoWhereInput[]
    NOT?: SaleInfoWhereInput | SaleInfoWhereInput[]
    id?: StringFilter<"SaleInfo"> | string
    plotId?: StringFilter<"SaleInfo"> | string
    saleDeedNumber?: StringNullableFilter<"SaleInfo"> | string | null
    saleDeedDate?: DateTimeNullableFilter<"SaleInfo"> | Date | string | null
    registrationOffice?: StringNullableFilter<"SaleInfo"> | string | null
    registeredAtSro?: StringNullableFilter<"SaleInfo"> | string | null
    saleCount?: IntNullableFilter<"SaleInfo"> | number | null
    plot?: XOR<PlotScalarRelationFilter, PlotWhereInput>
  }

  export type SaleInfoOrderByWithRelationInput = {
    id?: SortOrder
    plotId?: SortOrder
    saleDeedNumber?: SortOrderInput | SortOrder
    saleDeedDate?: SortOrderInput | SortOrder
    registrationOffice?: SortOrderInput | SortOrder
    registeredAtSro?: SortOrderInput | SortOrder
    saleCount?: SortOrderInput | SortOrder
    plot?: PlotOrderByWithRelationInput
  }

  export type SaleInfoWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    plotId?: string
    AND?: SaleInfoWhereInput | SaleInfoWhereInput[]
    OR?: SaleInfoWhereInput[]
    NOT?: SaleInfoWhereInput | SaleInfoWhereInput[]
    saleDeedNumber?: StringNullableFilter<"SaleInfo"> | string | null
    saleDeedDate?: DateTimeNullableFilter<"SaleInfo"> | Date | string | null
    registrationOffice?: StringNullableFilter<"SaleInfo"> | string | null
    registeredAtSro?: StringNullableFilter<"SaleInfo"> | string | null
    saleCount?: IntNullableFilter<"SaleInfo"> | number | null
    plot?: XOR<PlotScalarRelationFilter, PlotWhereInput>
  }, "id" | "plotId">

  export type SaleInfoOrderByWithAggregationInput = {
    id?: SortOrder
    plotId?: SortOrder
    saleDeedNumber?: SortOrderInput | SortOrder
    saleDeedDate?: SortOrderInput | SortOrder
    registrationOffice?: SortOrderInput | SortOrder
    registeredAtSro?: SortOrderInput | SortOrder
    saleCount?: SortOrderInput | SortOrder
    _count?: SaleInfoCountOrderByAggregateInput
    _avg?: SaleInfoAvgOrderByAggregateInput
    _max?: SaleInfoMaxOrderByAggregateInput
    _min?: SaleInfoMinOrderByAggregateInput
    _sum?: SaleInfoSumOrderByAggregateInput
  }

  export type SaleInfoScalarWhereWithAggregatesInput = {
    AND?: SaleInfoScalarWhereWithAggregatesInput | SaleInfoScalarWhereWithAggregatesInput[]
    OR?: SaleInfoScalarWhereWithAggregatesInput[]
    NOT?: SaleInfoScalarWhereWithAggregatesInput | SaleInfoScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"SaleInfo"> | string
    plotId?: StringWithAggregatesFilter<"SaleInfo"> | string
    saleDeedNumber?: StringNullableWithAggregatesFilter<"SaleInfo"> | string | null
    saleDeedDate?: DateTimeNullableWithAggregatesFilter<"SaleInfo"> | Date | string | null
    registrationOffice?: StringNullableWithAggregatesFilter<"SaleInfo"> | string | null
    registeredAtSro?: StringNullableWithAggregatesFilter<"SaleInfo"> | string | null
    saleCount?: IntNullableWithAggregatesFilter<"SaleInfo"> | number | null
  }

  export type PaymentWhereInput = {
    AND?: PaymentWhereInput | PaymentWhereInput[]
    OR?: PaymentWhereInput[]
    NOT?: PaymentWhereInput | PaymentWhereInput[]
    id?: StringFilter<"Payment"> | string
    plotId?: StringFilter<"Payment"> | string
    paymentType?: EnumPaymentTypeFilter<"Payment"> | $Enums.PaymentType
    payerName?: StringNullableFilter<"Payment"> | string | null
    referenceNumber?: StringNullableFilter<"Payment"> | string | null
    amount?: DecimalNullableFilter<"Payment"> | Decimal | DecimalJsLike | number | string | null
    bank?: StringNullableFilter<"Payment"> | string | null
    receiptDate?: DateTimeNullableFilter<"Payment"> | Date | string | null
    createdAt?: DateTimeFilter<"Payment"> | Date | string
    plot?: XOR<PlotScalarRelationFilter, PlotWhereInput>
  }

  export type PaymentOrderByWithRelationInput = {
    id?: SortOrder
    plotId?: SortOrder
    paymentType?: SortOrder
    payerName?: SortOrderInput | SortOrder
    referenceNumber?: SortOrderInput | SortOrder
    amount?: SortOrderInput | SortOrder
    bank?: SortOrderInput | SortOrder
    receiptDate?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    plot?: PlotOrderByWithRelationInput
  }

  export type PaymentWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: PaymentWhereInput | PaymentWhereInput[]
    OR?: PaymentWhereInput[]
    NOT?: PaymentWhereInput | PaymentWhereInput[]
    plotId?: StringFilter<"Payment"> | string
    paymentType?: EnumPaymentTypeFilter<"Payment"> | $Enums.PaymentType
    payerName?: StringNullableFilter<"Payment"> | string | null
    referenceNumber?: StringNullableFilter<"Payment"> | string | null
    amount?: DecimalNullableFilter<"Payment"> | Decimal | DecimalJsLike | number | string | null
    bank?: StringNullableFilter<"Payment"> | string | null
    receiptDate?: DateTimeNullableFilter<"Payment"> | Date | string | null
    createdAt?: DateTimeFilter<"Payment"> | Date | string
    plot?: XOR<PlotScalarRelationFilter, PlotWhereInput>
  }, "id">

  export type PaymentOrderByWithAggregationInput = {
    id?: SortOrder
    plotId?: SortOrder
    paymentType?: SortOrder
    payerName?: SortOrderInput | SortOrder
    referenceNumber?: SortOrderInput | SortOrder
    amount?: SortOrderInput | SortOrder
    bank?: SortOrderInput | SortOrder
    receiptDate?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: PaymentCountOrderByAggregateInput
    _avg?: PaymentAvgOrderByAggregateInput
    _max?: PaymentMaxOrderByAggregateInput
    _min?: PaymentMinOrderByAggregateInput
    _sum?: PaymentSumOrderByAggregateInput
  }

  export type PaymentScalarWhereWithAggregatesInput = {
    AND?: PaymentScalarWhereWithAggregatesInput | PaymentScalarWhereWithAggregatesInput[]
    OR?: PaymentScalarWhereWithAggregatesInput[]
    NOT?: PaymentScalarWhereWithAggregatesInput | PaymentScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Payment"> | string
    plotId?: StringWithAggregatesFilter<"Payment"> | string
    paymentType?: EnumPaymentTypeWithAggregatesFilter<"Payment"> | $Enums.PaymentType
    payerName?: StringNullableWithAggregatesFilter<"Payment"> | string | null
    referenceNumber?: StringNullableWithAggregatesFilter<"Payment"> | string | null
    amount?: DecimalNullableWithAggregatesFilter<"Payment"> | Decimal | DecimalJsLike | number | string | null
    bank?: StringNullableWithAggregatesFilter<"Payment"> | string | null
    receiptDate?: DateTimeNullableWithAggregatesFilter<"Payment"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Payment"> | Date | string
  }

  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: StringFilter<"User"> | string
    username?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    passwordHash?: StringFilter<"User"> | string
    role?: EnumUserRoleFilter<"User"> | $Enums.UserRole
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    auditLogs?: AuditLogListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    username?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    auditLogs?: AuditLogOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    username?: string
    email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    passwordHash?: StringFilter<"User"> | string
    role?: EnumUserRoleFilter<"User"> | $Enums.UserRole
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    auditLogs?: AuditLogListRelationFilter
  }, "id" | "username" | "email">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    username?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"User"> | string
    username?: StringWithAggregatesFilter<"User"> | string
    email?: StringWithAggregatesFilter<"User"> | string
    passwordHash?: StringWithAggregatesFilter<"User"> | string
    role?: EnumUserRoleWithAggregatesFilter<"User"> | $Enums.UserRole
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
  }

  export type AuditLogWhereInput = {
    AND?: AuditLogWhereInput | AuditLogWhereInput[]
    OR?: AuditLogWhereInput[]
    NOT?: AuditLogWhereInput | AuditLogWhereInput[]
    id?: StringFilter<"AuditLog"> | string
    userId?: StringNullableFilter<"AuditLog"> | string | null
    action?: StringFilter<"AuditLog"> | string
    tableName?: StringFilter<"AuditLog"> | string
    recordId?: StringFilter<"AuditLog"> | string
    details?: JsonNullableFilter<"AuditLog">
    createdAt?: DateTimeFilter<"AuditLog"> | Date | string
    user?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
    plot?: XOR<PlotNullableScalarRelationFilter, PlotWhereInput> | null
  }

  export type AuditLogOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrderInput | SortOrder
    action?: SortOrder
    tableName?: SortOrder
    recordId?: SortOrder
    details?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    user?: UserOrderByWithRelationInput
    plot?: PlotOrderByWithRelationInput
  }

  export type AuditLogWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: AuditLogWhereInput | AuditLogWhereInput[]
    OR?: AuditLogWhereInput[]
    NOT?: AuditLogWhereInput | AuditLogWhereInput[]
    userId?: StringNullableFilter<"AuditLog"> | string | null
    action?: StringFilter<"AuditLog"> | string
    tableName?: StringFilter<"AuditLog"> | string
    recordId?: StringFilter<"AuditLog"> | string
    details?: JsonNullableFilter<"AuditLog">
    createdAt?: DateTimeFilter<"AuditLog"> | Date | string
    user?: XOR<UserNullableScalarRelationFilter, UserWhereInput> | null
    plot?: XOR<PlotNullableScalarRelationFilter, PlotWhereInput> | null
  }, "id">

  export type AuditLogOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrderInput | SortOrder
    action?: SortOrder
    tableName?: SortOrder
    recordId?: SortOrder
    details?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: AuditLogCountOrderByAggregateInput
    _max?: AuditLogMaxOrderByAggregateInput
    _min?: AuditLogMinOrderByAggregateInput
  }

  export type AuditLogScalarWhereWithAggregatesInput = {
    AND?: AuditLogScalarWhereWithAggregatesInput | AuditLogScalarWhereWithAggregatesInput[]
    OR?: AuditLogScalarWhereWithAggregatesInput[]
    NOT?: AuditLogScalarWhereWithAggregatesInput | AuditLogScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"AuditLog"> | string
    userId?: StringNullableWithAggregatesFilter<"AuditLog"> | string | null
    action?: StringWithAggregatesFilter<"AuditLog"> | string
    tableName?: StringWithAggregatesFilter<"AuditLog"> | string
    recordId?: StringWithAggregatesFilter<"AuditLog"> | string
    details?: JsonNullableWithAggregatesFilter<"AuditLog">
    createdAt?: DateTimeWithAggregatesFilter<"AuditLog"> | Date | string
  }

  export type PlotCreateInput = {
    id?: string
    serialNumber: string
    plotNumber: string
    plotArea?: string | null
    surveyNumber?: string | null
    venture?: string | null
    plotStatus?: string | null
    lrsStatus?: string | null
    fencingStatus?: string | null
    digitalSurvey?: string | null
    description?: string | null
    remarks?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    owner?: OwnerCreateNestedOneWithoutPlotInput
    saleInfo?: SaleInfoCreateNestedOneWithoutPlotInput
    payments?: PaymentCreateNestedManyWithoutPlotInput
    images?: PlotImageCreateNestedManyWithoutPlotInput
    auditLogs?: AuditLogCreateNestedManyWithoutPlotInput
  }

  export type PlotUncheckedCreateInput = {
    id?: string
    serialNumber: string
    plotNumber: string
    plotArea?: string | null
    surveyNumber?: string | null
    venture?: string | null
    plotStatus?: string | null
    lrsStatus?: string | null
    fencingStatus?: string | null
    digitalSurvey?: string | null
    description?: string | null
    remarks?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    owner?: OwnerUncheckedCreateNestedOneWithoutPlotInput
    saleInfo?: SaleInfoUncheckedCreateNestedOneWithoutPlotInput
    payments?: PaymentUncheckedCreateNestedManyWithoutPlotInput
    images?: PlotImageUncheckedCreateNestedManyWithoutPlotInput
    auditLogs?: AuditLogUncheckedCreateNestedManyWithoutPlotInput
  }

  export type PlotUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    serialNumber?: StringFieldUpdateOperationsInput | string
    plotNumber?: StringFieldUpdateOperationsInput | string
    plotArea?: NullableStringFieldUpdateOperationsInput | string | null
    surveyNumber?: NullableStringFieldUpdateOperationsInput | string | null
    venture?: NullableStringFieldUpdateOperationsInput | string | null
    plotStatus?: NullableStringFieldUpdateOperationsInput | string | null
    lrsStatus?: NullableStringFieldUpdateOperationsInput | string | null
    fencingStatus?: NullableStringFieldUpdateOperationsInput | string | null
    digitalSurvey?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    owner?: OwnerUpdateOneWithoutPlotNestedInput
    saleInfo?: SaleInfoUpdateOneWithoutPlotNestedInput
    payments?: PaymentUpdateManyWithoutPlotNestedInput
    images?: PlotImageUpdateManyWithoutPlotNestedInput
    auditLogs?: AuditLogUpdateManyWithoutPlotNestedInput
  }

  export type PlotUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    serialNumber?: StringFieldUpdateOperationsInput | string
    plotNumber?: StringFieldUpdateOperationsInput | string
    plotArea?: NullableStringFieldUpdateOperationsInput | string | null
    surveyNumber?: NullableStringFieldUpdateOperationsInput | string | null
    venture?: NullableStringFieldUpdateOperationsInput | string | null
    plotStatus?: NullableStringFieldUpdateOperationsInput | string | null
    lrsStatus?: NullableStringFieldUpdateOperationsInput | string | null
    fencingStatus?: NullableStringFieldUpdateOperationsInput | string | null
    digitalSurvey?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    owner?: OwnerUncheckedUpdateOneWithoutPlotNestedInput
    saleInfo?: SaleInfoUncheckedUpdateOneWithoutPlotNestedInput
    payments?: PaymentUncheckedUpdateManyWithoutPlotNestedInput
    images?: PlotImageUncheckedUpdateManyWithoutPlotNestedInput
    auditLogs?: AuditLogUncheckedUpdateManyWithoutPlotNestedInput
  }

  export type PlotCreateManyInput = {
    id?: string
    serialNumber: string
    plotNumber: string
    plotArea?: string | null
    surveyNumber?: string | null
    venture?: string | null
    plotStatus?: string | null
    lrsStatus?: string | null
    fencingStatus?: string | null
    digitalSurvey?: string | null
    description?: string | null
    remarks?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type PlotUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    serialNumber?: StringFieldUpdateOperationsInput | string
    plotNumber?: StringFieldUpdateOperationsInput | string
    plotArea?: NullableStringFieldUpdateOperationsInput | string | null
    surveyNumber?: NullableStringFieldUpdateOperationsInput | string | null
    venture?: NullableStringFieldUpdateOperationsInput | string | null
    plotStatus?: NullableStringFieldUpdateOperationsInput | string | null
    lrsStatus?: NullableStringFieldUpdateOperationsInput | string | null
    fencingStatus?: NullableStringFieldUpdateOperationsInput | string | null
    digitalSurvey?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PlotUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    serialNumber?: StringFieldUpdateOperationsInput | string
    plotNumber?: StringFieldUpdateOperationsInput | string
    plotArea?: NullableStringFieldUpdateOperationsInput | string | null
    surveyNumber?: NullableStringFieldUpdateOperationsInput | string | null
    venture?: NullableStringFieldUpdateOperationsInput | string | null
    plotStatus?: NullableStringFieldUpdateOperationsInput | string | null
    lrsStatus?: NullableStringFieldUpdateOperationsInput | string | null
    fencingStatus?: NullableStringFieldUpdateOperationsInput | string | null
    digitalSurvey?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PlotImageCreateInput = {
    id?: string
    fileName: string
    mimeType: string
    data: Bytes
    fileSize: number
    createdAt?: Date | string
    plot: PlotCreateNestedOneWithoutImagesInput
  }

  export type PlotImageUncheckedCreateInput = {
    id?: string
    plotId: string
    fileName: string
    mimeType: string
    data: Bytes
    fileSize: number
    createdAt?: Date | string
  }

  export type PlotImageUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    fileName?: StringFieldUpdateOperationsInput | string
    mimeType?: StringFieldUpdateOperationsInput | string
    data?: BytesFieldUpdateOperationsInput | Bytes
    fileSize?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    plot?: PlotUpdateOneRequiredWithoutImagesNestedInput
  }

  export type PlotImageUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    plotId?: StringFieldUpdateOperationsInput | string
    fileName?: StringFieldUpdateOperationsInput | string
    mimeType?: StringFieldUpdateOperationsInput | string
    data?: BytesFieldUpdateOperationsInput | Bytes
    fileSize?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PlotImageCreateManyInput = {
    id?: string
    plotId: string
    fileName: string
    mimeType: string
    data: Bytes
    fileSize: number
    createdAt?: Date | string
  }

  export type PlotImageUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    fileName?: StringFieldUpdateOperationsInput | string
    mimeType?: StringFieldUpdateOperationsInput | string
    data?: BytesFieldUpdateOperationsInput | Bytes
    fileSize?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PlotImageUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    plotId?: StringFieldUpdateOperationsInput | string
    fileName?: StringFieldUpdateOperationsInput | string
    mimeType?: StringFieldUpdateOperationsInput | string
    data?: BytesFieldUpdateOperationsInput | Bytes
    fileSize?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OwnerCreateInput = {
    id?: string
    ownerName: string
    ownerMobile?: string | null
    residentOf?: string | null
    representedBy?: string | null
    representativeMobile?: string | null
    relationWithOwner?: string | null
    plot: PlotCreateNestedOneWithoutOwnerInput
  }

  export type OwnerUncheckedCreateInput = {
    id?: string
    plotId: string
    ownerName: string
    ownerMobile?: string | null
    residentOf?: string | null
    representedBy?: string | null
    representativeMobile?: string | null
    relationWithOwner?: string | null
  }

  export type OwnerUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    ownerName?: StringFieldUpdateOperationsInput | string
    ownerMobile?: NullableStringFieldUpdateOperationsInput | string | null
    residentOf?: NullableStringFieldUpdateOperationsInput | string | null
    representedBy?: NullableStringFieldUpdateOperationsInput | string | null
    representativeMobile?: NullableStringFieldUpdateOperationsInput | string | null
    relationWithOwner?: NullableStringFieldUpdateOperationsInput | string | null
    plot?: PlotUpdateOneRequiredWithoutOwnerNestedInput
  }

  export type OwnerUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    plotId?: StringFieldUpdateOperationsInput | string
    ownerName?: StringFieldUpdateOperationsInput | string
    ownerMobile?: NullableStringFieldUpdateOperationsInput | string | null
    residentOf?: NullableStringFieldUpdateOperationsInput | string | null
    representedBy?: NullableStringFieldUpdateOperationsInput | string | null
    representativeMobile?: NullableStringFieldUpdateOperationsInput | string | null
    relationWithOwner?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type OwnerCreateManyInput = {
    id?: string
    plotId: string
    ownerName: string
    ownerMobile?: string | null
    residentOf?: string | null
    representedBy?: string | null
    representativeMobile?: string | null
    relationWithOwner?: string | null
  }

  export type OwnerUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    ownerName?: StringFieldUpdateOperationsInput | string
    ownerMobile?: NullableStringFieldUpdateOperationsInput | string | null
    residentOf?: NullableStringFieldUpdateOperationsInput | string | null
    representedBy?: NullableStringFieldUpdateOperationsInput | string | null
    representativeMobile?: NullableStringFieldUpdateOperationsInput | string | null
    relationWithOwner?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type OwnerUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    plotId?: StringFieldUpdateOperationsInput | string
    ownerName?: StringFieldUpdateOperationsInput | string
    ownerMobile?: NullableStringFieldUpdateOperationsInput | string | null
    residentOf?: NullableStringFieldUpdateOperationsInput | string | null
    representedBy?: NullableStringFieldUpdateOperationsInput | string | null
    representativeMobile?: NullableStringFieldUpdateOperationsInput | string | null
    relationWithOwner?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type SaleInfoCreateInput = {
    id?: string
    saleDeedNumber?: string | null
    saleDeedDate?: Date | string | null
    registrationOffice?: string | null
    registeredAtSro?: string | null
    saleCount?: number | null
    plot: PlotCreateNestedOneWithoutSaleInfoInput
  }

  export type SaleInfoUncheckedCreateInput = {
    id?: string
    plotId: string
    saleDeedNumber?: string | null
    saleDeedDate?: Date | string | null
    registrationOffice?: string | null
    registeredAtSro?: string | null
    saleCount?: number | null
  }

  export type SaleInfoUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    saleDeedNumber?: NullableStringFieldUpdateOperationsInput | string | null
    saleDeedDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    registrationOffice?: NullableStringFieldUpdateOperationsInput | string | null
    registeredAtSro?: NullableStringFieldUpdateOperationsInput | string | null
    saleCount?: NullableIntFieldUpdateOperationsInput | number | null
    plot?: PlotUpdateOneRequiredWithoutSaleInfoNestedInput
  }

  export type SaleInfoUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    plotId?: StringFieldUpdateOperationsInput | string
    saleDeedNumber?: NullableStringFieldUpdateOperationsInput | string | null
    saleDeedDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    registrationOffice?: NullableStringFieldUpdateOperationsInput | string | null
    registeredAtSro?: NullableStringFieldUpdateOperationsInput | string | null
    saleCount?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type SaleInfoCreateManyInput = {
    id?: string
    plotId: string
    saleDeedNumber?: string | null
    saleDeedDate?: Date | string | null
    registrationOffice?: string | null
    registeredAtSro?: string | null
    saleCount?: number | null
  }

  export type SaleInfoUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    saleDeedNumber?: NullableStringFieldUpdateOperationsInput | string | null
    saleDeedDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    registrationOffice?: NullableStringFieldUpdateOperationsInput | string | null
    registeredAtSro?: NullableStringFieldUpdateOperationsInput | string | null
    saleCount?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type SaleInfoUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    plotId?: StringFieldUpdateOperationsInput | string
    saleDeedNumber?: NullableStringFieldUpdateOperationsInput | string | null
    saleDeedDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    registrationOffice?: NullableStringFieldUpdateOperationsInput | string | null
    registeredAtSro?: NullableStringFieldUpdateOperationsInput | string | null
    saleCount?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type PaymentCreateInput = {
    id?: string
    paymentType: $Enums.PaymentType
    payerName?: string | null
    referenceNumber?: string | null
    amount?: Decimal | DecimalJsLike | number | string | null
    bank?: string | null
    receiptDate?: Date | string | null
    createdAt?: Date | string
    plot: PlotCreateNestedOneWithoutPaymentsInput
  }

  export type PaymentUncheckedCreateInput = {
    id?: string
    plotId: string
    paymentType: $Enums.PaymentType
    payerName?: string | null
    referenceNumber?: string | null
    amount?: Decimal | DecimalJsLike | number | string | null
    bank?: string | null
    receiptDate?: Date | string | null
    createdAt?: Date | string
  }

  export type PaymentUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    paymentType?: EnumPaymentTypeFieldUpdateOperationsInput | $Enums.PaymentType
    payerName?: NullableStringFieldUpdateOperationsInput | string | null
    referenceNumber?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    bank?: NullableStringFieldUpdateOperationsInput | string | null
    receiptDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    plot?: PlotUpdateOneRequiredWithoutPaymentsNestedInput
  }

  export type PaymentUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    plotId?: StringFieldUpdateOperationsInput | string
    paymentType?: EnumPaymentTypeFieldUpdateOperationsInput | $Enums.PaymentType
    payerName?: NullableStringFieldUpdateOperationsInput | string | null
    referenceNumber?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    bank?: NullableStringFieldUpdateOperationsInput | string | null
    receiptDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentCreateManyInput = {
    id?: string
    plotId: string
    paymentType: $Enums.PaymentType
    payerName?: string | null
    referenceNumber?: string | null
    amount?: Decimal | DecimalJsLike | number | string | null
    bank?: string | null
    receiptDate?: Date | string | null
    createdAt?: Date | string
  }

  export type PaymentUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    paymentType?: EnumPaymentTypeFieldUpdateOperationsInput | $Enums.PaymentType
    payerName?: NullableStringFieldUpdateOperationsInput | string | null
    referenceNumber?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    bank?: NullableStringFieldUpdateOperationsInput | string | null
    receiptDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    plotId?: StringFieldUpdateOperationsInput | string
    paymentType?: EnumPaymentTypeFieldUpdateOperationsInput | $Enums.PaymentType
    payerName?: NullableStringFieldUpdateOperationsInput | string | null
    referenceNumber?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    bank?: NullableStringFieldUpdateOperationsInput | string | null
    receiptDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserCreateInput = {
    id?: string
    username: string
    email: string
    passwordHash: string
    role?: $Enums.UserRole
    createdAt?: Date | string
    updatedAt?: Date | string
    auditLogs?: AuditLogCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateInput = {
    id?: string
    username: string
    email: string
    passwordHash: string
    role?: $Enums.UserRole
    createdAt?: Date | string
    updatedAt?: Date | string
    auditLogs?: AuditLogUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    auditLogs?: AuditLogUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    auditLogs?: AuditLogUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateManyInput = {
    id?: string
    username: string
    email: string
    passwordHash: string
    role?: $Enums.UserRole
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogCreateInput = {
    id?: string
    action: string
    tableName: string
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    user?: UserCreateNestedOneWithoutAuditLogsInput
    plot?: PlotCreateNestedOneWithoutAuditLogsInput
  }

  export type AuditLogUncheckedCreateInput = {
    id?: string
    userId?: string | null
    action: string
    tableName: string
    recordId: string
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type AuditLogUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    tableName?: StringFieldUpdateOperationsInput | string
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneWithoutAuditLogsNestedInput
    plot?: PlotUpdateOneWithoutAuditLogsNestedInput
  }

  export type AuditLogUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    action?: StringFieldUpdateOperationsInput | string
    tableName?: StringFieldUpdateOperationsInput | string
    recordId?: StringFieldUpdateOperationsInput | string
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogCreateManyInput = {
    id?: string
    userId?: string | null
    action: string
    tableName: string
    recordId: string
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type AuditLogUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    tableName?: StringFieldUpdateOperationsInput | string
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    action?: StringFieldUpdateOperationsInput | string
    tableName?: StringFieldUpdateOperationsInput | string
    recordId?: StringFieldUpdateOperationsInput | string
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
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

  export type OwnerNullableScalarRelationFilter = {
    is?: OwnerWhereInput | null
    isNot?: OwnerWhereInput | null
  }

  export type SaleInfoNullableScalarRelationFilter = {
    is?: SaleInfoWhereInput | null
    isNot?: SaleInfoWhereInput | null
  }

  export type PaymentListRelationFilter = {
    every?: PaymentWhereInput
    some?: PaymentWhereInput
    none?: PaymentWhereInput
  }

  export type PlotImageListRelationFilter = {
    every?: PlotImageWhereInput
    some?: PlotImageWhereInput
    none?: PlotImageWhereInput
  }

  export type AuditLogListRelationFilter = {
    every?: AuditLogWhereInput
    some?: AuditLogWhereInput
    none?: AuditLogWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type PaymentOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PlotImageOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AuditLogOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PlotCountOrderByAggregateInput = {
    id?: SortOrder
    serialNumber?: SortOrder
    plotNumber?: SortOrder
    plotArea?: SortOrder
    surveyNumber?: SortOrder
    venture?: SortOrder
    plotStatus?: SortOrder
    lrsStatus?: SortOrder
    fencingStatus?: SortOrder
    digitalSurvey?: SortOrder
    description?: SortOrder
    remarks?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PlotMaxOrderByAggregateInput = {
    id?: SortOrder
    serialNumber?: SortOrder
    plotNumber?: SortOrder
    plotArea?: SortOrder
    surveyNumber?: SortOrder
    venture?: SortOrder
    plotStatus?: SortOrder
    lrsStatus?: SortOrder
    fencingStatus?: SortOrder
    digitalSurvey?: SortOrder
    description?: SortOrder
    remarks?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type PlotMinOrderByAggregateInput = {
    id?: SortOrder
    serialNumber?: SortOrder
    plotNumber?: SortOrder
    plotArea?: SortOrder
    surveyNumber?: SortOrder
    venture?: SortOrder
    plotStatus?: SortOrder
    lrsStatus?: SortOrder
    fencingStatus?: SortOrder
    digitalSurvey?: SortOrder
    description?: SortOrder
    remarks?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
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

  export type BytesFilter<$PrismaModel = never> = {
    equals?: Bytes | BytesFieldRefInput<$PrismaModel>
    in?: Bytes[] | ListBytesFieldRefInput<$PrismaModel>
    notIn?: Bytes[] | ListBytesFieldRefInput<$PrismaModel>
    not?: NestedBytesFilter<$PrismaModel> | Bytes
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

  export type PlotScalarRelationFilter = {
    is?: PlotWhereInput
    isNot?: PlotWhereInput
  }

  export type PlotImageCountOrderByAggregateInput = {
    id?: SortOrder
    plotId?: SortOrder
    fileName?: SortOrder
    mimeType?: SortOrder
    data?: SortOrder
    fileSize?: SortOrder
    createdAt?: SortOrder
  }

  export type PlotImageAvgOrderByAggregateInput = {
    fileSize?: SortOrder
  }

  export type PlotImageMaxOrderByAggregateInput = {
    id?: SortOrder
    plotId?: SortOrder
    fileName?: SortOrder
    mimeType?: SortOrder
    data?: SortOrder
    fileSize?: SortOrder
    createdAt?: SortOrder
  }

  export type PlotImageMinOrderByAggregateInput = {
    id?: SortOrder
    plotId?: SortOrder
    fileName?: SortOrder
    mimeType?: SortOrder
    data?: SortOrder
    fileSize?: SortOrder
    createdAt?: SortOrder
  }

  export type PlotImageSumOrderByAggregateInput = {
    fileSize?: SortOrder
  }

  export type BytesWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Bytes | BytesFieldRefInput<$PrismaModel>
    in?: Bytes[] | ListBytesFieldRefInput<$PrismaModel>
    notIn?: Bytes[] | ListBytesFieldRefInput<$PrismaModel>
    not?: NestedBytesWithAggregatesFilter<$PrismaModel> | Bytes
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBytesFilter<$PrismaModel>
    _max?: NestedBytesFilter<$PrismaModel>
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

  export type OwnerCountOrderByAggregateInput = {
    id?: SortOrder
    plotId?: SortOrder
    ownerName?: SortOrder
    ownerMobile?: SortOrder
    residentOf?: SortOrder
    representedBy?: SortOrder
    representativeMobile?: SortOrder
    relationWithOwner?: SortOrder
  }

  export type OwnerMaxOrderByAggregateInput = {
    id?: SortOrder
    plotId?: SortOrder
    ownerName?: SortOrder
    ownerMobile?: SortOrder
    residentOf?: SortOrder
    representedBy?: SortOrder
    representativeMobile?: SortOrder
    relationWithOwner?: SortOrder
  }

  export type OwnerMinOrderByAggregateInput = {
    id?: SortOrder
    plotId?: SortOrder
    ownerName?: SortOrder
    ownerMobile?: SortOrder
    residentOf?: SortOrder
    representedBy?: SortOrder
    representativeMobile?: SortOrder
    relationWithOwner?: SortOrder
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

  export type SaleInfoCountOrderByAggregateInput = {
    id?: SortOrder
    plotId?: SortOrder
    saleDeedNumber?: SortOrder
    saleDeedDate?: SortOrder
    registrationOffice?: SortOrder
    registeredAtSro?: SortOrder
    saleCount?: SortOrder
  }

  export type SaleInfoAvgOrderByAggregateInput = {
    saleCount?: SortOrder
  }

  export type SaleInfoMaxOrderByAggregateInput = {
    id?: SortOrder
    plotId?: SortOrder
    saleDeedNumber?: SortOrder
    saleDeedDate?: SortOrder
    registrationOffice?: SortOrder
    registeredAtSro?: SortOrder
    saleCount?: SortOrder
  }

  export type SaleInfoMinOrderByAggregateInput = {
    id?: SortOrder
    plotId?: SortOrder
    saleDeedNumber?: SortOrder
    saleDeedDate?: SortOrder
    registrationOffice?: SortOrder
    registeredAtSro?: SortOrder
    saleCount?: SortOrder
  }

  export type SaleInfoSumOrderByAggregateInput = {
    saleCount?: SortOrder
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

  export type EnumPaymentTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentType | EnumPaymentTypeFieldRefInput<$PrismaModel>
    in?: $Enums.PaymentType[] | ListEnumPaymentTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.PaymentType[] | ListEnumPaymentTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumPaymentTypeFilter<$PrismaModel> | $Enums.PaymentType
  }

  export type DecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
  }

  export type PaymentCountOrderByAggregateInput = {
    id?: SortOrder
    plotId?: SortOrder
    paymentType?: SortOrder
    payerName?: SortOrder
    referenceNumber?: SortOrder
    amount?: SortOrder
    bank?: SortOrder
    receiptDate?: SortOrder
    createdAt?: SortOrder
  }

  export type PaymentAvgOrderByAggregateInput = {
    amount?: SortOrder
  }

  export type PaymentMaxOrderByAggregateInput = {
    id?: SortOrder
    plotId?: SortOrder
    paymentType?: SortOrder
    payerName?: SortOrder
    referenceNumber?: SortOrder
    amount?: SortOrder
    bank?: SortOrder
    receiptDate?: SortOrder
    createdAt?: SortOrder
  }

  export type PaymentMinOrderByAggregateInput = {
    id?: SortOrder
    plotId?: SortOrder
    paymentType?: SortOrder
    payerName?: SortOrder
    referenceNumber?: SortOrder
    amount?: SortOrder
    bank?: SortOrder
    receiptDate?: SortOrder
    createdAt?: SortOrder
  }

  export type PaymentSumOrderByAggregateInput = {
    amount?: SortOrder
  }

  export type EnumPaymentTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentType | EnumPaymentTypeFieldRefInput<$PrismaModel>
    in?: $Enums.PaymentType[] | ListEnumPaymentTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.PaymentType[] | ListEnumPaymentTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumPaymentTypeWithAggregatesFilter<$PrismaModel> | $Enums.PaymentType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumPaymentTypeFilter<$PrismaModel>
    _max?: NestedEnumPaymentTypeFilter<$PrismaModel>
  }

  export type DecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }

  export type EnumUserRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleFilter<$PrismaModel> | $Enums.UserRole
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    username?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    username?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    username?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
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
  export type JsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type UserNullableScalarRelationFilter = {
    is?: UserWhereInput | null
    isNot?: UserWhereInput | null
  }

  export type PlotNullableScalarRelationFilter = {
    is?: PlotWhereInput | null
    isNot?: PlotWhereInput | null
  }

  export type AuditLogCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    action?: SortOrder
    tableName?: SortOrder
    recordId?: SortOrder
    details?: SortOrder
    createdAt?: SortOrder
  }

  export type AuditLogMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    action?: SortOrder
    tableName?: SortOrder
    recordId?: SortOrder
    createdAt?: SortOrder
  }

  export type AuditLogMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    action?: SortOrder
    tableName?: SortOrder
    recordId?: SortOrder
    createdAt?: SortOrder
  }
  export type JsonNullableWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedJsonNullableFilter<$PrismaModel>
    _max?: NestedJsonNullableFilter<$PrismaModel>
  }

  export type OwnerCreateNestedOneWithoutPlotInput = {
    create?: XOR<OwnerCreateWithoutPlotInput, OwnerUncheckedCreateWithoutPlotInput>
    connectOrCreate?: OwnerCreateOrConnectWithoutPlotInput
    connect?: OwnerWhereUniqueInput
  }

  export type SaleInfoCreateNestedOneWithoutPlotInput = {
    create?: XOR<SaleInfoCreateWithoutPlotInput, SaleInfoUncheckedCreateWithoutPlotInput>
    connectOrCreate?: SaleInfoCreateOrConnectWithoutPlotInput
    connect?: SaleInfoWhereUniqueInput
  }

  export type PaymentCreateNestedManyWithoutPlotInput = {
    create?: XOR<PaymentCreateWithoutPlotInput, PaymentUncheckedCreateWithoutPlotInput> | PaymentCreateWithoutPlotInput[] | PaymentUncheckedCreateWithoutPlotInput[]
    connectOrCreate?: PaymentCreateOrConnectWithoutPlotInput | PaymentCreateOrConnectWithoutPlotInput[]
    createMany?: PaymentCreateManyPlotInputEnvelope
    connect?: PaymentWhereUniqueInput | PaymentWhereUniqueInput[]
  }

  export type PlotImageCreateNestedManyWithoutPlotInput = {
    create?: XOR<PlotImageCreateWithoutPlotInput, PlotImageUncheckedCreateWithoutPlotInput> | PlotImageCreateWithoutPlotInput[] | PlotImageUncheckedCreateWithoutPlotInput[]
    connectOrCreate?: PlotImageCreateOrConnectWithoutPlotInput | PlotImageCreateOrConnectWithoutPlotInput[]
    createMany?: PlotImageCreateManyPlotInputEnvelope
    connect?: PlotImageWhereUniqueInput | PlotImageWhereUniqueInput[]
  }

  export type AuditLogCreateNestedManyWithoutPlotInput = {
    create?: XOR<AuditLogCreateWithoutPlotInput, AuditLogUncheckedCreateWithoutPlotInput> | AuditLogCreateWithoutPlotInput[] | AuditLogUncheckedCreateWithoutPlotInput[]
    connectOrCreate?: AuditLogCreateOrConnectWithoutPlotInput | AuditLogCreateOrConnectWithoutPlotInput[]
    createMany?: AuditLogCreateManyPlotInputEnvelope
    connect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
  }

  export type OwnerUncheckedCreateNestedOneWithoutPlotInput = {
    create?: XOR<OwnerCreateWithoutPlotInput, OwnerUncheckedCreateWithoutPlotInput>
    connectOrCreate?: OwnerCreateOrConnectWithoutPlotInput
    connect?: OwnerWhereUniqueInput
  }

  export type SaleInfoUncheckedCreateNestedOneWithoutPlotInput = {
    create?: XOR<SaleInfoCreateWithoutPlotInput, SaleInfoUncheckedCreateWithoutPlotInput>
    connectOrCreate?: SaleInfoCreateOrConnectWithoutPlotInput
    connect?: SaleInfoWhereUniqueInput
  }

  export type PaymentUncheckedCreateNestedManyWithoutPlotInput = {
    create?: XOR<PaymentCreateWithoutPlotInput, PaymentUncheckedCreateWithoutPlotInput> | PaymentCreateWithoutPlotInput[] | PaymentUncheckedCreateWithoutPlotInput[]
    connectOrCreate?: PaymentCreateOrConnectWithoutPlotInput | PaymentCreateOrConnectWithoutPlotInput[]
    createMany?: PaymentCreateManyPlotInputEnvelope
    connect?: PaymentWhereUniqueInput | PaymentWhereUniqueInput[]
  }

  export type PlotImageUncheckedCreateNestedManyWithoutPlotInput = {
    create?: XOR<PlotImageCreateWithoutPlotInput, PlotImageUncheckedCreateWithoutPlotInput> | PlotImageCreateWithoutPlotInput[] | PlotImageUncheckedCreateWithoutPlotInput[]
    connectOrCreate?: PlotImageCreateOrConnectWithoutPlotInput | PlotImageCreateOrConnectWithoutPlotInput[]
    createMany?: PlotImageCreateManyPlotInputEnvelope
    connect?: PlotImageWhereUniqueInput | PlotImageWhereUniqueInput[]
  }

  export type AuditLogUncheckedCreateNestedManyWithoutPlotInput = {
    create?: XOR<AuditLogCreateWithoutPlotInput, AuditLogUncheckedCreateWithoutPlotInput> | AuditLogCreateWithoutPlotInput[] | AuditLogUncheckedCreateWithoutPlotInput[]
    connectOrCreate?: AuditLogCreateOrConnectWithoutPlotInput | AuditLogCreateOrConnectWithoutPlotInput[]
    createMany?: AuditLogCreateManyPlotInputEnvelope
    connect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type OwnerUpdateOneWithoutPlotNestedInput = {
    create?: XOR<OwnerCreateWithoutPlotInput, OwnerUncheckedCreateWithoutPlotInput>
    connectOrCreate?: OwnerCreateOrConnectWithoutPlotInput
    upsert?: OwnerUpsertWithoutPlotInput
    disconnect?: OwnerWhereInput | boolean
    delete?: OwnerWhereInput | boolean
    connect?: OwnerWhereUniqueInput
    update?: XOR<XOR<OwnerUpdateToOneWithWhereWithoutPlotInput, OwnerUpdateWithoutPlotInput>, OwnerUncheckedUpdateWithoutPlotInput>
  }

  export type SaleInfoUpdateOneWithoutPlotNestedInput = {
    create?: XOR<SaleInfoCreateWithoutPlotInput, SaleInfoUncheckedCreateWithoutPlotInput>
    connectOrCreate?: SaleInfoCreateOrConnectWithoutPlotInput
    upsert?: SaleInfoUpsertWithoutPlotInput
    disconnect?: SaleInfoWhereInput | boolean
    delete?: SaleInfoWhereInput | boolean
    connect?: SaleInfoWhereUniqueInput
    update?: XOR<XOR<SaleInfoUpdateToOneWithWhereWithoutPlotInput, SaleInfoUpdateWithoutPlotInput>, SaleInfoUncheckedUpdateWithoutPlotInput>
  }

  export type PaymentUpdateManyWithoutPlotNestedInput = {
    create?: XOR<PaymentCreateWithoutPlotInput, PaymentUncheckedCreateWithoutPlotInput> | PaymentCreateWithoutPlotInput[] | PaymentUncheckedCreateWithoutPlotInput[]
    connectOrCreate?: PaymentCreateOrConnectWithoutPlotInput | PaymentCreateOrConnectWithoutPlotInput[]
    upsert?: PaymentUpsertWithWhereUniqueWithoutPlotInput | PaymentUpsertWithWhereUniqueWithoutPlotInput[]
    createMany?: PaymentCreateManyPlotInputEnvelope
    set?: PaymentWhereUniqueInput | PaymentWhereUniqueInput[]
    disconnect?: PaymentWhereUniqueInput | PaymentWhereUniqueInput[]
    delete?: PaymentWhereUniqueInput | PaymentWhereUniqueInput[]
    connect?: PaymentWhereUniqueInput | PaymentWhereUniqueInput[]
    update?: PaymentUpdateWithWhereUniqueWithoutPlotInput | PaymentUpdateWithWhereUniqueWithoutPlotInput[]
    updateMany?: PaymentUpdateManyWithWhereWithoutPlotInput | PaymentUpdateManyWithWhereWithoutPlotInput[]
    deleteMany?: PaymentScalarWhereInput | PaymentScalarWhereInput[]
  }

  export type PlotImageUpdateManyWithoutPlotNestedInput = {
    create?: XOR<PlotImageCreateWithoutPlotInput, PlotImageUncheckedCreateWithoutPlotInput> | PlotImageCreateWithoutPlotInput[] | PlotImageUncheckedCreateWithoutPlotInput[]
    connectOrCreate?: PlotImageCreateOrConnectWithoutPlotInput | PlotImageCreateOrConnectWithoutPlotInput[]
    upsert?: PlotImageUpsertWithWhereUniqueWithoutPlotInput | PlotImageUpsertWithWhereUniqueWithoutPlotInput[]
    createMany?: PlotImageCreateManyPlotInputEnvelope
    set?: PlotImageWhereUniqueInput | PlotImageWhereUniqueInput[]
    disconnect?: PlotImageWhereUniqueInput | PlotImageWhereUniqueInput[]
    delete?: PlotImageWhereUniqueInput | PlotImageWhereUniqueInput[]
    connect?: PlotImageWhereUniqueInput | PlotImageWhereUniqueInput[]
    update?: PlotImageUpdateWithWhereUniqueWithoutPlotInput | PlotImageUpdateWithWhereUniqueWithoutPlotInput[]
    updateMany?: PlotImageUpdateManyWithWhereWithoutPlotInput | PlotImageUpdateManyWithWhereWithoutPlotInput[]
    deleteMany?: PlotImageScalarWhereInput | PlotImageScalarWhereInput[]
  }

  export type AuditLogUpdateManyWithoutPlotNestedInput = {
    create?: XOR<AuditLogCreateWithoutPlotInput, AuditLogUncheckedCreateWithoutPlotInput> | AuditLogCreateWithoutPlotInput[] | AuditLogUncheckedCreateWithoutPlotInput[]
    connectOrCreate?: AuditLogCreateOrConnectWithoutPlotInput | AuditLogCreateOrConnectWithoutPlotInput[]
    upsert?: AuditLogUpsertWithWhereUniqueWithoutPlotInput | AuditLogUpsertWithWhereUniqueWithoutPlotInput[]
    createMany?: AuditLogCreateManyPlotInputEnvelope
    set?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    disconnect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    delete?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    connect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    update?: AuditLogUpdateWithWhereUniqueWithoutPlotInput | AuditLogUpdateWithWhereUniqueWithoutPlotInput[]
    updateMany?: AuditLogUpdateManyWithWhereWithoutPlotInput | AuditLogUpdateManyWithWhereWithoutPlotInput[]
    deleteMany?: AuditLogScalarWhereInput | AuditLogScalarWhereInput[]
  }

  export type OwnerUncheckedUpdateOneWithoutPlotNestedInput = {
    create?: XOR<OwnerCreateWithoutPlotInput, OwnerUncheckedCreateWithoutPlotInput>
    connectOrCreate?: OwnerCreateOrConnectWithoutPlotInput
    upsert?: OwnerUpsertWithoutPlotInput
    disconnect?: OwnerWhereInput | boolean
    delete?: OwnerWhereInput | boolean
    connect?: OwnerWhereUniqueInput
    update?: XOR<XOR<OwnerUpdateToOneWithWhereWithoutPlotInput, OwnerUpdateWithoutPlotInput>, OwnerUncheckedUpdateWithoutPlotInput>
  }

  export type SaleInfoUncheckedUpdateOneWithoutPlotNestedInput = {
    create?: XOR<SaleInfoCreateWithoutPlotInput, SaleInfoUncheckedCreateWithoutPlotInput>
    connectOrCreate?: SaleInfoCreateOrConnectWithoutPlotInput
    upsert?: SaleInfoUpsertWithoutPlotInput
    disconnect?: SaleInfoWhereInput | boolean
    delete?: SaleInfoWhereInput | boolean
    connect?: SaleInfoWhereUniqueInput
    update?: XOR<XOR<SaleInfoUpdateToOneWithWhereWithoutPlotInput, SaleInfoUpdateWithoutPlotInput>, SaleInfoUncheckedUpdateWithoutPlotInput>
  }

  export type PaymentUncheckedUpdateManyWithoutPlotNestedInput = {
    create?: XOR<PaymentCreateWithoutPlotInput, PaymentUncheckedCreateWithoutPlotInput> | PaymentCreateWithoutPlotInput[] | PaymentUncheckedCreateWithoutPlotInput[]
    connectOrCreate?: PaymentCreateOrConnectWithoutPlotInput | PaymentCreateOrConnectWithoutPlotInput[]
    upsert?: PaymentUpsertWithWhereUniqueWithoutPlotInput | PaymentUpsertWithWhereUniqueWithoutPlotInput[]
    createMany?: PaymentCreateManyPlotInputEnvelope
    set?: PaymentWhereUniqueInput | PaymentWhereUniqueInput[]
    disconnect?: PaymentWhereUniqueInput | PaymentWhereUniqueInput[]
    delete?: PaymentWhereUniqueInput | PaymentWhereUniqueInput[]
    connect?: PaymentWhereUniqueInput | PaymentWhereUniqueInput[]
    update?: PaymentUpdateWithWhereUniqueWithoutPlotInput | PaymentUpdateWithWhereUniqueWithoutPlotInput[]
    updateMany?: PaymentUpdateManyWithWhereWithoutPlotInput | PaymentUpdateManyWithWhereWithoutPlotInput[]
    deleteMany?: PaymentScalarWhereInput | PaymentScalarWhereInput[]
  }

  export type PlotImageUncheckedUpdateManyWithoutPlotNestedInput = {
    create?: XOR<PlotImageCreateWithoutPlotInput, PlotImageUncheckedCreateWithoutPlotInput> | PlotImageCreateWithoutPlotInput[] | PlotImageUncheckedCreateWithoutPlotInput[]
    connectOrCreate?: PlotImageCreateOrConnectWithoutPlotInput | PlotImageCreateOrConnectWithoutPlotInput[]
    upsert?: PlotImageUpsertWithWhereUniqueWithoutPlotInput | PlotImageUpsertWithWhereUniqueWithoutPlotInput[]
    createMany?: PlotImageCreateManyPlotInputEnvelope
    set?: PlotImageWhereUniqueInput | PlotImageWhereUniqueInput[]
    disconnect?: PlotImageWhereUniqueInput | PlotImageWhereUniqueInput[]
    delete?: PlotImageWhereUniqueInput | PlotImageWhereUniqueInput[]
    connect?: PlotImageWhereUniqueInput | PlotImageWhereUniqueInput[]
    update?: PlotImageUpdateWithWhereUniqueWithoutPlotInput | PlotImageUpdateWithWhereUniqueWithoutPlotInput[]
    updateMany?: PlotImageUpdateManyWithWhereWithoutPlotInput | PlotImageUpdateManyWithWhereWithoutPlotInput[]
    deleteMany?: PlotImageScalarWhereInput | PlotImageScalarWhereInput[]
  }

  export type AuditLogUncheckedUpdateManyWithoutPlotNestedInput = {
    create?: XOR<AuditLogCreateWithoutPlotInput, AuditLogUncheckedCreateWithoutPlotInput> | AuditLogCreateWithoutPlotInput[] | AuditLogUncheckedCreateWithoutPlotInput[]
    connectOrCreate?: AuditLogCreateOrConnectWithoutPlotInput | AuditLogCreateOrConnectWithoutPlotInput[]
    upsert?: AuditLogUpsertWithWhereUniqueWithoutPlotInput | AuditLogUpsertWithWhereUniqueWithoutPlotInput[]
    createMany?: AuditLogCreateManyPlotInputEnvelope
    set?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    disconnect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    delete?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    connect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    update?: AuditLogUpdateWithWhereUniqueWithoutPlotInput | AuditLogUpdateWithWhereUniqueWithoutPlotInput[]
    updateMany?: AuditLogUpdateManyWithWhereWithoutPlotInput | AuditLogUpdateManyWithWhereWithoutPlotInput[]
    deleteMany?: AuditLogScalarWhereInput | AuditLogScalarWhereInput[]
  }

  export type PlotCreateNestedOneWithoutImagesInput = {
    create?: XOR<PlotCreateWithoutImagesInput, PlotUncheckedCreateWithoutImagesInput>
    connectOrCreate?: PlotCreateOrConnectWithoutImagesInput
    connect?: PlotWhereUniqueInput
  }

  export type BytesFieldUpdateOperationsInput = {
    set?: Bytes
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type PlotUpdateOneRequiredWithoutImagesNestedInput = {
    create?: XOR<PlotCreateWithoutImagesInput, PlotUncheckedCreateWithoutImagesInput>
    connectOrCreate?: PlotCreateOrConnectWithoutImagesInput
    upsert?: PlotUpsertWithoutImagesInput
    connect?: PlotWhereUniqueInput
    update?: XOR<XOR<PlotUpdateToOneWithWhereWithoutImagesInput, PlotUpdateWithoutImagesInput>, PlotUncheckedUpdateWithoutImagesInput>
  }

  export type PlotCreateNestedOneWithoutOwnerInput = {
    create?: XOR<PlotCreateWithoutOwnerInput, PlotUncheckedCreateWithoutOwnerInput>
    connectOrCreate?: PlotCreateOrConnectWithoutOwnerInput
    connect?: PlotWhereUniqueInput
  }

  export type PlotUpdateOneRequiredWithoutOwnerNestedInput = {
    create?: XOR<PlotCreateWithoutOwnerInput, PlotUncheckedCreateWithoutOwnerInput>
    connectOrCreate?: PlotCreateOrConnectWithoutOwnerInput
    upsert?: PlotUpsertWithoutOwnerInput
    connect?: PlotWhereUniqueInput
    update?: XOR<XOR<PlotUpdateToOneWithWhereWithoutOwnerInput, PlotUpdateWithoutOwnerInput>, PlotUncheckedUpdateWithoutOwnerInput>
  }

  export type PlotCreateNestedOneWithoutSaleInfoInput = {
    create?: XOR<PlotCreateWithoutSaleInfoInput, PlotUncheckedCreateWithoutSaleInfoInput>
    connectOrCreate?: PlotCreateOrConnectWithoutSaleInfoInput
    connect?: PlotWhereUniqueInput
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type PlotUpdateOneRequiredWithoutSaleInfoNestedInput = {
    create?: XOR<PlotCreateWithoutSaleInfoInput, PlotUncheckedCreateWithoutSaleInfoInput>
    connectOrCreate?: PlotCreateOrConnectWithoutSaleInfoInput
    upsert?: PlotUpsertWithoutSaleInfoInput
    connect?: PlotWhereUniqueInput
    update?: XOR<XOR<PlotUpdateToOneWithWhereWithoutSaleInfoInput, PlotUpdateWithoutSaleInfoInput>, PlotUncheckedUpdateWithoutSaleInfoInput>
  }

  export type PlotCreateNestedOneWithoutPaymentsInput = {
    create?: XOR<PlotCreateWithoutPaymentsInput, PlotUncheckedCreateWithoutPaymentsInput>
    connectOrCreate?: PlotCreateOrConnectWithoutPaymentsInput
    connect?: PlotWhereUniqueInput
  }

  export type EnumPaymentTypeFieldUpdateOperationsInput = {
    set?: $Enums.PaymentType
  }

  export type NullableDecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string | null
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type PlotUpdateOneRequiredWithoutPaymentsNestedInput = {
    create?: XOR<PlotCreateWithoutPaymentsInput, PlotUncheckedCreateWithoutPaymentsInput>
    connectOrCreate?: PlotCreateOrConnectWithoutPaymentsInput
    upsert?: PlotUpsertWithoutPaymentsInput
    connect?: PlotWhereUniqueInput
    update?: XOR<XOR<PlotUpdateToOneWithWhereWithoutPaymentsInput, PlotUpdateWithoutPaymentsInput>, PlotUncheckedUpdateWithoutPaymentsInput>
  }

  export type AuditLogCreateNestedManyWithoutUserInput = {
    create?: XOR<AuditLogCreateWithoutUserInput, AuditLogUncheckedCreateWithoutUserInput> | AuditLogCreateWithoutUserInput[] | AuditLogUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AuditLogCreateOrConnectWithoutUserInput | AuditLogCreateOrConnectWithoutUserInput[]
    createMany?: AuditLogCreateManyUserInputEnvelope
    connect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
  }

  export type AuditLogUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<AuditLogCreateWithoutUserInput, AuditLogUncheckedCreateWithoutUserInput> | AuditLogCreateWithoutUserInput[] | AuditLogUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AuditLogCreateOrConnectWithoutUserInput | AuditLogCreateOrConnectWithoutUserInput[]
    createMany?: AuditLogCreateManyUserInputEnvelope
    connect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
  }

  export type EnumUserRoleFieldUpdateOperationsInput = {
    set?: $Enums.UserRole
  }

  export type AuditLogUpdateManyWithoutUserNestedInput = {
    create?: XOR<AuditLogCreateWithoutUserInput, AuditLogUncheckedCreateWithoutUserInput> | AuditLogCreateWithoutUserInput[] | AuditLogUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AuditLogCreateOrConnectWithoutUserInput | AuditLogCreateOrConnectWithoutUserInput[]
    upsert?: AuditLogUpsertWithWhereUniqueWithoutUserInput | AuditLogUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: AuditLogCreateManyUserInputEnvelope
    set?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    disconnect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    delete?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    connect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    update?: AuditLogUpdateWithWhereUniqueWithoutUserInput | AuditLogUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: AuditLogUpdateManyWithWhereWithoutUserInput | AuditLogUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: AuditLogScalarWhereInput | AuditLogScalarWhereInput[]
  }

  export type AuditLogUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<AuditLogCreateWithoutUserInput, AuditLogUncheckedCreateWithoutUserInput> | AuditLogCreateWithoutUserInput[] | AuditLogUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AuditLogCreateOrConnectWithoutUserInput | AuditLogCreateOrConnectWithoutUserInput[]
    upsert?: AuditLogUpsertWithWhereUniqueWithoutUserInput | AuditLogUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: AuditLogCreateManyUserInputEnvelope
    set?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    disconnect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    delete?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    connect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    update?: AuditLogUpdateWithWhereUniqueWithoutUserInput | AuditLogUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: AuditLogUpdateManyWithWhereWithoutUserInput | AuditLogUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: AuditLogScalarWhereInput | AuditLogScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutAuditLogsInput = {
    create?: XOR<UserCreateWithoutAuditLogsInput, UserUncheckedCreateWithoutAuditLogsInput>
    connectOrCreate?: UserCreateOrConnectWithoutAuditLogsInput
    connect?: UserWhereUniqueInput
  }

  export type PlotCreateNestedOneWithoutAuditLogsInput = {
    create?: XOR<PlotCreateWithoutAuditLogsInput, PlotUncheckedCreateWithoutAuditLogsInput>
    connectOrCreate?: PlotCreateOrConnectWithoutAuditLogsInput
    connect?: PlotWhereUniqueInput
  }

  export type UserUpdateOneWithoutAuditLogsNestedInput = {
    create?: XOR<UserCreateWithoutAuditLogsInput, UserUncheckedCreateWithoutAuditLogsInput>
    connectOrCreate?: UserCreateOrConnectWithoutAuditLogsInput
    upsert?: UserUpsertWithoutAuditLogsInput
    disconnect?: UserWhereInput | boolean
    delete?: UserWhereInput | boolean
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutAuditLogsInput, UserUpdateWithoutAuditLogsInput>, UserUncheckedUpdateWithoutAuditLogsInput>
  }

  export type PlotUpdateOneWithoutAuditLogsNestedInput = {
    create?: XOR<PlotCreateWithoutAuditLogsInput, PlotUncheckedCreateWithoutAuditLogsInput>
    connectOrCreate?: PlotCreateOrConnectWithoutAuditLogsInput
    upsert?: PlotUpsertWithoutAuditLogsInput
    disconnect?: PlotWhereInput | boolean
    delete?: PlotWhereInput | boolean
    connect?: PlotWhereUniqueInput
    update?: XOR<XOR<PlotUpdateToOneWithWhereWithoutAuditLogsInput, PlotUpdateWithoutAuditLogsInput>, PlotUncheckedUpdateWithoutAuditLogsInput>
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

  export type NestedBytesFilter<$PrismaModel = never> = {
    equals?: Bytes | BytesFieldRefInput<$PrismaModel>
    in?: Bytes[] | ListBytesFieldRefInput<$PrismaModel>
    notIn?: Bytes[] | ListBytesFieldRefInput<$PrismaModel>
    not?: NestedBytesFilter<$PrismaModel> | Bytes
  }

  export type NestedBytesWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Bytes | BytesFieldRefInput<$PrismaModel>
    in?: Bytes[] | ListBytesFieldRefInput<$PrismaModel>
    notIn?: Bytes[] | ListBytesFieldRefInput<$PrismaModel>
    not?: NestedBytesWithAggregatesFilter<$PrismaModel> | Bytes
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBytesFilter<$PrismaModel>
    _max?: NestedBytesFilter<$PrismaModel>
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

  export type NestedEnumPaymentTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentType | EnumPaymentTypeFieldRefInput<$PrismaModel>
    in?: $Enums.PaymentType[] | ListEnumPaymentTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.PaymentType[] | ListEnumPaymentTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumPaymentTypeFilter<$PrismaModel> | $Enums.PaymentType
  }

  export type NestedDecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
  }

  export type NestedEnumPaymentTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.PaymentType | EnumPaymentTypeFieldRefInput<$PrismaModel>
    in?: $Enums.PaymentType[] | ListEnumPaymentTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.PaymentType[] | ListEnumPaymentTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumPaymentTypeWithAggregatesFilter<$PrismaModel> | $Enums.PaymentType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumPaymentTypeFilter<$PrismaModel>
    _max?: NestedEnumPaymentTypeFilter<$PrismaModel>
  }

  export type NestedDecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }

  export type NestedEnumUserRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleFilter<$PrismaModel> | $Enums.UserRole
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
  export type NestedJsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type OwnerCreateWithoutPlotInput = {
    id?: string
    ownerName: string
    ownerMobile?: string | null
    residentOf?: string | null
    representedBy?: string | null
    representativeMobile?: string | null
    relationWithOwner?: string | null
  }

  export type OwnerUncheckedCreateWithoutPlotInput = {
    id?: string
    ownerName: string
    ownerMobile?: string | null
    residentOf?: string | null
    representedBy?: string | null
    representativeMobile?: string | null
    relationWithOwner?: string | null
  }

  export type OwnerCreateOrConnectWithoutPlotInput = {
    where: OwnerWhereUniqueInput
    create: XOR<OwnerCreateWithoutPlotInput, OwnerUncheckedCreateWithoutPlotInput>
  }

  export type SaleInfoCreateWithoutPlotInput = {
    id?: string
    saleDeedNumber?: string | null
    saleDeedDate?: Date | string | null
    registrationOffice?: string | null
    registeredAtSro?: string | null
    saleCount?: number | null
  }

  export type SaleInfoUncheckedCreateWithoutPlotInput = {
    id?: string
    saleDeedNumber?: string | null
    saleDeedDate?: Date | string | null
    registrationOffice?: string | null
    registeredAtSro?: string | null
    saleCount?: number | null
  }

  export type SaleInfoCreateOrConnectWithoutPlotInput = {
    where: SaleInfoWhereUniqueInput
    create: XOR<SaleInfoCreateWithoutPlotInput, SaleInfoUncheckedCreateWithoutPlotInput>
  }

  export type PaymentCreateWithoutPlotInput = {
    id?: string
    paymentType: $Enums.PaymentType
    payerName?: string | null
    referenceNumber?: string | null
    amount?: Decimal | DecimalJsLike | number | string | null
    bank?: string | null
    receiptDate?: Date | string | null
    createdAt?: Date | string
  }

  export type PaymentUncheckedCreateWithoutPlotInput = {
    id?: string
    paymentType: $Enums.PaymentType
    payerName?: string | null
    referenceNumber?: string | null
    amount?: Decimal | DecimalJsLike | number | string | null
    bank?: string | null
    receiptDate?: Date | string | null
    createdAt?: Date | string
  }

  export type PaymentCreateOrConnectWithoutPlotInput = {
    where: PaymentWhereUniqueInput
    create: XOR<PaymentCreateWithoutPlotInput, PaymentUncheckedCreateWithoutPlotInput>
  }

  export type PaymentCreateManyPlotInputEnvelope = {
    data: PaymentCreateManyPlotInput | PaymentCreateManyPlotInput[]
    skipDuplicates?: boolean
  }

  export type PlotImageCreateWithoutPlotInput = {
    id?: string
    fileName: string
    mimeType: string
    data: Bytes
    fileSize: number
    createdAt?: Date | string
  }

  export type PlotImageUncheckedCreateWithoutPlotInput = {
    id?: string
    fileName: string
    mimeType: string
    data: Bytes
    fileSize: number
    createdAt?: Date | string
  }

  export type PlotImageCreateOrConnectWithoutPlotInput = {
    where: PlotImageWhereUniqueInput
    create: XOR<PlotImageCreateWithoutPlotInput, PlotImageUncheckedCreateWithoutPlotInput>
  }

  export type PlotImageCreateManyPlotInputEnvelope = {
    data: PlotImageCreateManyPlotInput | PlotImageCreateManyPlotInput[]
    skipDuplicates?: boolean
  }

  export type AuditLogCreateWithoutPlotInput = {
    id?: string
    action: string
    tableName: string
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    user?: UserCreateNestedOneWithoutAuditLogsInput
  }

  export type AuditLogUncheckedCreateWithoutPlotInput = {
    id?: string
    userId?: string | null
    action: string
    tableName: string
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type AuditLogCreateOrConnectWithoutPlotInput = {
    where: AuditLogWhereUniqueInput
    create: XOR<AuditLogCreateWithoutPlotInput, AuditLogUncheckedCreateWithoutPlotInput>
  }

  export type AuditLogCreateManyPlotInputEnvelope = {
    data: AuditLogCreateManyPlotInput | AuditLogCreateManyPlotInput[]
    skipDuplicates?: boolean
  }

  export type OwnerUpsertWithoutPlotInput = {
    update: XOR<OwnerUpdateWithoutPlotInput, OwnerUncheckedUpdateWithoutPlotInput>
    create: XOR<OwnerCreateWithoutPlotInput, OwnerUncheckedCreateWithoutPlotInput>
    where?: OwnerWhereInput
  }

  export type OwnerUpdateToOneWithWhereWithoutPlotInput = {
    where?: OwnerWhereInput
    data: XOR<OwnerUpdateWithoutPlotInput, OwnerUncheckedUpdateWithoutPlotInput>
  }

  export type OwnerUpdateWithoutPlotInput = {
    id?: StringFieldUpdateOperationsInput | string
    ownerName?: StringFieldUpdateOperationsInput | string
    ownerMobile?: NullableStringFieldUpdateOperationsInput | string | null
    residentOf?: NullableStringFieldUpdateOperationsInput | string | null
    representedBy?: NullableStringFieldUpdateOperationsInput | string | null
    representativeMobile?: NullableStringFieldUpdateOperationsInput | string | null
    relationWithOwner?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type OwnerUncheckedUpdateWithoutPlotInput = {
    id?: StringFieldUpdateOperationsInput | string
    ownerName?: StringFieldUpdateOperationsInput | string
    ownerMobile?: NullableStringFieldUpdateOperationsInput | string | null
    residentOf?: NullableStringFieldUpdateOperationsInput | string | null
    representedBy?: NullableStringFieldUpdateOperationsInput | string | null
    representativeMobile?: NullableStringFieldUpdateOperationsInput | string | null
    relationWithOwner?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type SaleInfoUpsertWithoutPlotInput = {
    update: XOR<SaleInfoUpdateWithoutPlotInput, SaleInfoUncheckedUpdateWithoutPlotInput>
    create: XOR<SaleInfoCreateWithoutPlotInput, SaleInfoUncheckedCreateWithoutPlotInput>
    where?: SaleInfoWhereInput
  }

  export type SaleInfoUpdateToOneWithWhereWithoutPlotInput = {
    where?: SaleInfoWhereInput
    data: XOR<SaleInfoUpdateWithoutPlotInput, SaleInfoUncheckedUpdateWithoutPlotInput>
  }

  export type SaleInfoUpdateWithoutPlotInput = {
    id?: StringFieldUpdateOperationsInput | string
    saleDeedNumber?: NullableStringFieldUpdateOperationsInput | string | null
    saleDeedDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    registrationOffice?: NullableStringFieldUpdateOperationsInput | string | null
    registeredAtSro?: NullableStringFieldUpdateOperationsInput | string | null
    saleCount?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type SaleInfoUncheckedUpdateWithoutPlotInput = {
    id?: StringFieldUpdateOperationsInput | string
    saleDeedNumber?: NullableStringFieldUpdateOperationsInput | string | null
    saleDeedDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    registrationOffice?: NullableStringFieldUpdateOperationsInput | string | null
    registeredAtSro?: NullableStringFieldUpdateOperationsInput | string | null
    saleCount?: NullableIntFieldUpdateOperationsInput | number | null
  }

  export type PaymentUpsertWithWhereUniqueWithoutPlotInput = {
    where: PaymentWhereUniqueInput
    update: XOR<PaymentUpdateWithoutPlotInput, PaymentUncheckedUpdateWithoutPlotInput>
    create: XOR<PaymentCreateWithoutPlotInput, PaymentUncheckedCreateWithoutPlotInput>
  }

  export type PaymentUpdateWithWhereUniqueWithoutPlotInput = {
    where: PaymentWhereUniqueInput
    data: XOR<PaymentUpdateWithoutPlotInput, PaymentUncheckedUpdateWithoutPlotInput>
  }

  export type PaymentUpdateManyWithWhereWithoutPlotInput = {
    where: PaymentScalarWhereInput
    data: XOR<PaymentUpdateManyMutationInput, PaymentUncheckedUpdateManyWithoutPlotInput>
  }

  export type PaymentScalarWhereInput = {
    AND?: PaymentScalarWhereInput | PaymentScalarWhereInput[]
    OR?: PaymentScalarWhereInput[]
    NOT?: PaymentScalarWhereInput | PaymentScalarWhereInput[]
    id?: StringFilter<"Payment"> | string
    plotId?: StringFilter<"Payment"> | string
    paymentType?: EnumPaymentTypeFilter<"Payment"> | $Enums.PaymentType
    payerName?: StringNullableFilter<"Payment"> | string | null
    referenceNumber?: StringNullableFilter<"Payment"> | string | null
    amount?: DecimalNullableFilter<"Payment"> | Decimal | DecimalJsLike | number | string | null
    bank?: StringNullableFilter<"Payment"> | string | null
    receiptDate?: DateTimeNullableFilter<"Payment"> | Date | string | null
    createdAt?: DateTimeFilter<"Payment"> | Date | string
  }

  export type PlotImageUpsertWithWhereUniqueWithoutPlotInput = {
    where: PlotImageWhereUniqueInput
    update: XOR<PlotImageUpdateWithoutPlotInput, PlotImageUncheckedUpdateWithoutPlotInput>
    create: XOR<PlotImageCreateWithoutPlotInput, PlotImageUncheckedCreateWithoutPlotInput>
  }

  export type PlotImageUpdateWithWhereUniqueWithoutPlotInput = {
    where: PlotImageWhereUniqueInput
    data: XOR<PlotImageUpdateWithoutPlotInput, PlotImageUncheckedUpdateWithoutPlotInput>
  }

  export type PlotImageUpdateManyWithWhereWithoutPlotInput = {
    where: PlotImageScalarWhereInput
    data: XOR<PlotImageUpdateManyMutationInput, PlotImageUncheckedUpdateManyWithoutPlotInput>
  }

  export type PlotImageScalarWhereInput = {
    AND?: PlotImageScalarWhereInput | PlotImageScalarWhereInput[]
    OR?: PlotImageScalarWhereInput[]
    NOT?: PlotImageScalarWhereInput | PlotImageScalarWhereInput[]
    id?: StringFilter<"PlotImage"> | string
    plotId?: StringFilter<"PlotImage"> | string
    fileName?: StringFilter<"PlotImage"> | string
    mimeType?: StringFilter<"PlotImage"> | string
    data?: BytesFilter<"PlotImage"> | Bytes
    fileSize?: IntFilter<"PlotImage"> | number
    createdAt?: DateTimeFilter<"PlotImage"> | Date | string
  }

  export type AuditLogUpsertWithWhereUniqueWithoutPlotInput = {
    where: AuditLogWhereUniqueInput
    update: XOR<AuditLogUpdateWithoutPlotInput, AuditLogUncheckedUpdateWithoutPlotInput>
    create: XOR<AuditLogCreateWithoutPlotInput, AuditLogUncheckedCreateWithoutPlotInput>
  }

  export type AuditLogUpdateWithWhereUniqueWithoutPlotInput = {
    where: AuditLogWhereUniqueInput
    data: XOR<AuditLogUpdateWithoutPlotInput, AuditLogUncheckedUpdateWithoutPlotInput>
  }

  export type AuditLogUpdateManyWithWhereWithoutPlotInput = {
    where: AuditLogScalarWhereInput
    data: XOR<AuditLogUpdateManyMutationInput, AuditLogUncheckedUpdateManyWithoutPlotInput>
  }

  export type AuditLogScalarWhereInput = {
    AND?: AuditLogScalarWhereInput | AuditLogScalarWhereInput[]
    OR?: AuditLogScalarWhereInput[]
    NOT?: AuditLogScalarWhereInput | AuditLogScalarWhereInput[]
    id?: StringFilter<"AuditLog"> | string
    userId?: StringNullableFilter<"AuditLog"> | string | null
    action?: StringFilter<"AuditLog"> | string
    tableName?: StringFilter<"AuditLog"> | string
    recordId?: StringFilter<"AuditLog"> | string
    details?: JsonNullableFilter<"AuditLog">
    createdAt?: DateTimeFilter<"AuditLog"> | Date | string
  }

  export type PlotCreateWithoutImagesInput = {
    id?: string
    serialNumber: string
    plotNumber: string
    plotArea?: string | null
    surveyNumber?: string | null
    venture?: string | null
    plotStatus?: string | null
    lrsStatus?: string | null
    fencingStatus?: string | null
    digitalSurvey?: string | null
    description?: string | null
    remarks?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    owner?: OwnerCreateNestedOneWithoutPlotInput
    saleInfo?: SaleInfoCreateNestedOneWithoutPlotInput
    payments?: PaymentCreateNestedManyWithoutPlotInput
    auditLogs?: AuditLogCreateNestedManyWithoutPlotInput
  }

  export type PlotUncheckedCreateWithoutImagesInput = {
    id?: string
    serialNumber: string
    plotNumber: string
    plotArea?: string | null
    surveyNumber?: string | null
    venture?: string | null
    plotStatus?: string | null
    lrsStatus?: string | null
    fencingStatus?: string | null
    digitalSurvey?: string | null
    description?: string | null
    remarks?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    owner?: OwnerUncheckedCreateNestedOneWithoutPlotInput
    saleInfo?: SaleInfoUncheckedCreateNestedOneWithoutPlotInput
    payments?: PaymentUncheckedCreateNestedManyWithoutPlotInput
    auditLogs?: AuditLogUncheckedCreateNestedManyWithoutPlotInput
  }

  export type PlotCreateOrConnectWithoutImagesInput = {
    where: PlotWhereUniqueInput
    create: XOR<PlotCreateWithoutImagesInput, PlotUncheckedCreateWithoutImagesInput>
  }

  export type PlotUpsertWithoutImagesInput = {
    update: XOR<PlotUpdateWithoutImagesInput, PlotUncheckedUpdateWithoutImagesInput>
    create: XOR<PlotCreateWithoutImagesInput, PlotUncheckedCreateWithoutImagesInput>
    where?: PlotWhereInput
  }

  export type PlotUpdateToOneWithWhereWithoutImagesInput = {
    where?: PlotWhereInput
    data: XOR<PlotUpdateWithoutImagesInput, PlotUncheckedUpdateWithoutImagesInput>
  }

  export type PlotUpdateWithoutImagesInput = {
    id?: StringFieldUpdateOperationsInput | string
    serialNumber?: StringFieldUpdateOperationsInput | string
    plotNumber?: StringFieldUpdateOperationsInput | string
    plotArea?: NullableStringFieldUpdateOperationsInput | string | null
    surveyNumber?: NullableStringFieldUpdateOperationsInput | string | null
    venture?: NullableStringFieldUpdateOperationsInput | string | null
    plotStatus?: NullableStringFieldUpdateOperationsInput | string | null
    lrsStatus?: NullableStringFieldUpdateOperationsInput | string | null
    fencingStatus?: NullableStringFieldUpdateOperationsInput | string | null
    digitalSurvey?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    owner?: OwnerUpdateOneWithoutPlotNestedInput
    saleInfo?: SaleInfoUpdateOneWithoutPlotNestedInput
    payments?: PaymentUpdateManyWithoutPlotNestedInput
    auditLogs?: AuditLogUpdateManyWithoutPlotNestedInput
  }

  export type PlotUncheckedUpdateWithoutImagesInput = {
    id?: StringFieldUpdateOperationsInput | string
    serialNumber?: StringFieldUpdateOperationsInput | string
    plotNumber?: StringFieldUpdateOperationsInput | string
    plotArea?: NullableStringFieldUpdateOperationsInput | string | null
    surveyNumber?: NullableStringFieldUpdateOperationsInput | string | null
    venture?: NullableStringFieldUpdateOperationsInput | string | null
    plotStatus?: NullableStringFieldUpdateOperationsInput | string | null
    lrsStatus?: NullableStringFieldUpdateOperationsInput | string | null
    fencingStatus?: NullableStringFieldUpdateOperationsInput | string | null
    digitalSurvey?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    owner?: OwnerUncheckedUpdateOneWithoutPlotNestedInput
    saleInfo?: SaleInfoUncheckedUpdateOneWithoutPlotNestedInput
    payments?: PaymentUncheckedUpdateManyWithoutPlotNestedInput
    auditLogs?: AuditLogUncheckedUpdateManyWithoutPlotNestedInput
  }

  export type PlotCreateWithoutOwnerInput = {
    id?: string
    serialNumber: string
    plotNumber: string
    plotArea?: string | null
    surveyNumber?: string | null
    venture?: string | null
    plotStatus?: string | null
    lrsStatus?: string | null
    fencingStatus?: string | null
    digitalSurvey?: string | null
    description?: string | null
    remarks?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    saleInfo?: SaleInfoCreateNestedOneWithoutPlotInput
    payments?: PaymentCreateNestedManyWithoutPlotInput
    images?: PlotImageCreateNestedManyWithoutPlotInput
    auditLogs?: AuditLogCreateNestedManyWithoutPlotInput
  }

  export type PlotUncheckedCreateWithoutOwnerInput = {
    id?: string
    serialNumber: string
    plotNumber: string
    plotArea?: string | null
    surveyNumber?: string | null
    venture?: string | null
    plotStatus?: string | null
    lrsStatus?: string | null
    fencingStatus?: string | null
    digitalSurvey?: string | null
    description?: string | null
    remarks?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    saleInfo?: SaleInfoUncheckedCreateNestedOneWithoutPlotInput
    payments?: PaymentUncheckedCreateNestedManyWithoutPlotInput
    images?: PlotImageUncheckedCreateNestedManyWithoutPlotInput
    auditLogs?: AuditLogUncheckedCreateNestedManyWithoutPlotInput
  }

  export type PlotCreateOrConnectWithoutOwnerInput = {
    where: PlotWhereUniqueInput
    create: XOR<PlotCreateWithoutOwnerInput, PlotUncheckedCreateWithoutOwnerInput>
  }

  export type PlotUpsertWithoutOwnerInput = {
    update: XOR<PlotUpdateWithoutOwnerInput, PlotUncheckedUpdateWithoutOwnerInput>
    create: XOR<PlotCreateWithoutOwnerInput, PlotUncheckedCreateWithoutOwnerInput>
    where?: PlotWhereInput
  }

  export type PlotUpdateToOneWithWhereWithoutOwnerInput = {
    where?: PlotWhereInput
    data: XOR<PlotUpdateWithoutOwnerInput, PlotUncheckedUpdateWithoutOwnerInput>
  }

  export type PlotUpdateWithoutOwnerInput = {
    id?: StringFieldUpdateOperationsInput | string
    serialNumber?: StringFieldUpdateOperationsInput | string
    plotNumber?: StringFieldUpdateOperationsInput | string
    plotArea?: NullableStringFieldUpdateOperationsInput | string | null
    surveyNumber?: NullableStringFieldUpdateOperationsInput | string | null
    venture?: NullableStringFieldUpdateOperationsInput | string | null
    plotStatus?: NullableStringFieldUpdateOperationsInput | string | null
    lrsStatus?: NullableStringFieldUpdateOperationsInput | string | null
    fencingStatus?: NullableStringFieldUpdateOperationsInput | string | null
    digitalSurvey?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    saleInfo?: SaleInfoUpdateOneWithoutPlotNestedInput
    payments?: PaymentUpdateManyWithoutPlotNestedInput
    images?: PlotImageUpdateManyWithoutPlotNestedInput
    auditLogs?: AuditLogUpdateManyWithoutPlotNestedInput
  }

  export type PlotUncheckedUpdateWithoutOwnerInput = {
    id?: StringFieldUpdateOperationsInput | string
    serialNumber?: StringFieldUpdateOperationsInput | string
    plotNumber?: StringFieldUpdateOperationsInput | string
    plotArea?: NullableStringFieldUpdateOperationsInput | string | null
    surveyNumber?: NullableStringFieldUpdateOperationsInput | string | null
    venture?: NullableStringFieldUpdateOperationsInput | string | null
    plotStatus?: NullableStringFieldUpdateOperationsInput | string | null
    lrsStatus?: NullableStringFieldUpdateOperationsInput | string | null
    fencingStatus?: NullableStringFieldUpdateOperationsInput | string | null
    digitalSurvey?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    saleInfo?: SaleInfoUncheckedUpdateOneWithoutPlotNestedInput
    payments?: PaymentUncheckedUpdateManyWithoutPlotNestedInput
    images?: PlotImageUncheckedUpdateManyWithoutPlotNestedInput
    auditLogs?: AuditLogUncheckedUpdateManyWithoutPlotNestedInput
  }

  export type PlotCreateWithoutSaleInfoInput = {
    id?: string
    serialNumber: string
    plotNumber: string
    plotArea?: string | null
    surveyNumber?: string | null
    venture?: string | null
    plotStatus?: string | null
    lrsStatus?: string | null
    fencingStatus?: string | null
    digitalSurvey?: string | null
    description?: string | null
    remarks?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    owner?: OwnerCreateNestedOneWithoutPlotInput
    payments?: PaymentCreateNestedManyWithoutPlotInput
    images?: PlotImageCreateNestedManyWithoutPlotInput
    auditLogs?: AuditLogCreateNestedManyWithoutPlotInput
  }

  export type PlotUncheckedCreateWithoutSaleInfoInput = {
    id?: string
    serialNumber: string
    plotNumber: string
    plotArea?: string | null
    surveyNumber?: string | null
    venture?: string | null
    plotStatus?: string | null
    lrsStatus?: string | null
    fencingStatus?: string | null
    digitalSurvey?: string | null
    description?: string | null
    remarks?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    owner?: OwnerUncheckedCreateNestedOneWithoutPlotInput
    payments?: PaymentUncheckedCreateNestedManyWithoutPlotInput
    images?: PlotImageUncheckedCreateNestedManyWithoutPlotInput
    auditLogs?: AuditLogUncheckedCreateNestedManyWithoutPlotInput
  }

  export type PlotCreateOrConnectWithoutSaleInfoInput = {
    where: PlotWhereUniqueInput
    create: XOR<PlotCreateWithoutSaleInfoInput, PlotUncheckedCreateWithoutSaleInfoInput>
  }

  export type PlotUpsertWithoutSaleInfoInput = {
    update: XOR<PlotUpdateWithoutSaleInfoInput, PlotUncheckedUpdateWithoutSaleInfoInput>
    create: XOR<PlotCreateWithoutSaleInfoInput, PlotUncheckedCreateWithoutSaleInfoInput>
    where?: PlotWhereInput
  }

  export type PlotUpdateToOneWithWhereWithoutSaleInfoInput = {
    where?: PlotWhereInput
    data: XOR<PlotUpdateWithoutSaleInfoInput, PlotUncheckedUpdateWithoutSaleInfoInput>
  }

  export type PlotUpdateWithoutSaleInfoInput = {
    id?: StringFieldUpdateOperationsInput | string
    serialNumber?: StringFieldUpdateOperationsInput | string
    plotNumber?: StringFieldUpdateOperationsInput | string
    plotArea?: NullableStringFieldUpdateOperationsInput | string | null
    surveyNumber?: NullableStringFieldUpdateOperationsInput | string | null
    venture?: NullableStringFieldUpdateOperationsInput | string | null
    plotStatus?: NullableStringFieldUpdateOperationsInput | string | null
    lrsStatus?: NullableStringFieldUpdateOperationsInput | string | null
    fencingStatus?: NullableStringFieldUpdateOperationsInput | string | null
    digitalSurvey?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    owner?: OwnerUpdateOneWithoutPlotNestedInput
    payments?: PaymentUpdateManyWithoutPlotNestedInput
    images?: PlotImageUpdateManyWithoutPlotNestedInput
    auditLogs?: AuditLogUpdateManyWithoutPlotNestedInput
  }

  export type PlotUncheckedUpdateWithoutSaleInfoInput = {
    id?: StringFieldUpdateOperationsInput | string
    serialNumber?: StringFieldUpdateOperationsInput | string
    plotNumber?: StringFieldUpdateOperationsInput | string
    plotArea?: NullableStringFieldUpdateOperationsInput | string | null
    surveyNumber?: NullableStringFieldUpdateOperationsInput | string | null
    venture?: NullableStringFieldUpdateOperationsInput | string | null
    plotStatus?: NullableStringFieldUpdateOperationsInput | string | null
    lrsStatus?: NullableStringFieldUpdateOperationsInput | string | null
    fencingStatus?: NullableStringFieldUpdateOperationsInput | string | null
    digitalSurvey?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    owner?: OwnerUncheckedUpdateOneWithoutPlotNestedInput
    payments?: PaymentUncheckedUpdateManyWithoutPlotNestedInput
    images?: PlotImageUncheckedUpdateManyWithoutPlotNestedInput
    auditLogs?: AuditLogUncheckedUpdateManyWithoutPlotNestedInput
  }

  export type PlotCreateWithoutPaymentsInput = {
    id?: string
    serialNumber: string
    plotNumber: string
    plotArea?: string | null
    surveyNumber?: string | null
    venture?: string | null
    plotStatus?: string | null
    lrsStatus?: string | null
    fencingStatus?: string | null
    digitalSurvey?: string | null
    description?: string | null
    remarks?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    owner?: OwnerCreateNestedOneWithoutPlotInput
    saleInfo?: SaleInfoCreateNestedOneWithoutPlotInput
    images?: PlotImageCreateNestedManyWithoutPlotInput
    auditLogs?: AuditLogCreateNestedManyWithoutPlotInput
  }

  export type PlotUncheckedCreateWithoutPaymentsInput = {
    id?: string
    serialNumber: string
    plotNumber: string
    plotArea?: string | null
    surveyNumber?: string | null
    venture?: string | null
    plotStatus?: string | null
    lrsStatus?: string | null
    fencingStatus?: string | null
    digitalSurvey?: string | null
    description?: string | null
    remarks?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    owner?: OwnerUncheckedCreateNestedOneWithoutPlotInput
    saleInfo?: SaleInfoUncheckedCreateNestedOneWithoutPlotInput
    images?: PlotImageUncheckedCreateNestedManyWithoutPlotInput
    auditLogs?: AuditLogUncheckedCreateNestedManyWithoutPlotInput
  }

  export type PlotCreateOrConnectWithoutPaymentsInput = {
    where: PlotWhereUniqueInput
    create: XOR<PlotCreateWithoutPaymentsInput, PlotUncheckedCreateWithoutPaymentsInput>
  }

  export type PlotUpsertWithoutPaymentsInput = {
    update: XOR<PlotUpdateWithoutPaymentsInput, PlotUncheckedUpdateWithoutPaymentsInput>
    create: XOR<PlotCreateWithoutPaymentsInput, PlotUncheckedCreateWithoutPaymentsInput>
    where?: PlotWhereInput
  }

  export type PlotUpdateToOneWithWhereWithoutPaymentsInput = {
    where?: PlotWhereInput
    data: XOR<PlotUpdateWithoutPaymentsInput, PlotUncheckedUpdateWithoutPaymentsInput>
  }

  export type PlotUpdateWithoutPaymentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    serialNumber?: StringFieldUpdateOperationsInput | string
    plotNumber?: StringFieldUpdateOperationsInput | string
    plotArea?: NullableStringFieldUpdateOperationsInput | string | null
    surveyNumber?: NullableStringFieldUpdateOperationsInput | string | null
    venture?: NullableStringFieldUpdateOperationsInput | string | null
    plotStatus?: NullableStringFieldUpdateOperationsInput | string | null
    lrsStatus?: NullableStringFieldUpdateOperationsInput | string | null
    fencingStatus?: NullableStringFieldUpdateOperationsInput | string | null
    digitalSurvey?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    owner?: OwnerUpdateOneWithoutPlotNestedInput
    saleInfo?: SaleInfoUpdateOneWithoutPlotNestedInput
    images?: PlotImageUpdateManyWithoutPlotNestedInput
    auditLogs?: AuditLogUpdateManyWithoutPlotNestedInput
  }

  export type PlotUncheckedUpdateWithoutPaymentsInput = {
    id?: StringFieldUpdateOperationsInput | string
    serialNumber?: StringFieldUpdateOperationsInput | string
    plotNumber?: StringFieldUpdateOperationsInput | string
    plotArea?: NullableStringFieldUpdateOperationsInput | string | null
    surveyNumber?: NullableStringFieldUpdateOperationsInput | string | null
    venture?: NullableStringFieldUpdateOperationsInput | string | null
    plotStatus?: NullableStringFieldUpdateOperationsInput | string | null
    lrsStatus?: NullableStringFieldUpdateOperationsInput | string | null
    fencingStatus?: NullableStringFieldUpdateOperationsInput | string | null
    digitalSurvey?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    owner?: OwnerUncheckedUpdateOneWithoutPlotNestedInput
    saleInfo?: SaleInfoUncheckedUpdateOneWithoutPlotNestedInput
    images?: PlotImageUncheckedUpdateManyWithoutPlotNestedInput
    auditLogs?: AuditLogUncheckedUpdateManyWithoutPlotNestedInput
  }

  export type AuditLogCreateWithoutUserInput = {
    id?: string
    action: string
    tableName: string
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    plot?: PlotCreateNestedOneWithoutAuditLogsInput
  }

  export type AuditLogUncheckedCreateWithoutUserInput = {
    id?: string
    action: string
    tableName: string
    recordId: string
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type AuditLogCreateOrConnectWithoutUserInput = {
    where: AuditLogWhereUniqueInput
    create: XOR<AuditLogCreateWithoutUserInput, AuditLogUncheckedCreateWithoutUserInput>
  }

  export type AuditLogCreateManyUserInputEnvelope = {
    data: AuditLogCreateManyUserInput | AuditLogCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type AuditLogUpsertWithWhereUniqueWithoutUserInput = {
    where: AuditLogWhereUniqueInput
    update: XOR<AuditLogUpdateWithoutUserInput, AuditLogUncheckedUpdateWithoutUserInput>
    create: XOR<AuditLogCreateWithoutUserInput, AuditLogUncheckedCreateWithoutUserInput>
  }

  export type AuditLogUpdateWithWhereUniqueWithoutUserInput = {
    where: AuditLogWhereUniqueInput
    data: XOR<AuditLogUpdateWithoutUserInput, AuditLogUncheckedUpdateWithoutUserInput>
  }

  export type AuditLogUpdateManyWithWhereWithoutUserInput = {
    where: AuditLogScalarWhereInput
    data: XOR<AuditLogUpdateManyMutationInput, AuditLogUncheckedUpdateManyWithoutUserInput>
  }

  export type UserCreateWithoutAuditLogsInput = {
    id?: string
    username: string
    email: string
    passwordHash: string
    role?: $Enums.UserRole
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUncheckedCreateWithoutAuditLogsInput = {
    id?: string
    username: string
    email: string
    passwordHash: string
    role?: $Enums.UserRole
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserCreateOrConnectWithoutAuditLogsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutAuditLogsInput, UserUncheckedCreateWithoutAuditLogsInput>
  }

  export type PlotCreateWithoutAuditLogsInput = {
    id?: string
    serialNumber: string
    plotNumber: string
    plotArea?: string | null
    surveyNumber?: string | null
    venture?: string | null
    plotStatus?: string | null
    lrsStatus?: string | null
    fencingStatus?: string | null
    digitalSurvey?: string | null
    description?: string | null
    remarks?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    owner?: OwnerCreateNestedOneWithoutPlotInput
    saleInfo?: SaleInfoCreateNestedOneWithoutPlotInput
    payments?: PaymentCreateNestedManyWithoutPlotInput
    images?: PlotImageCreateNestedManyWithoutPlotInput
  }

  export type PlotUncheckedCreateWithoutAuditLogsInput = {
    id?: string
    serialNumber: string
    plotNumber: string
    plotArea?: string | null
    surveyNumber?: string | null
    venture?: string | null
    plotStatus?: string | null
    lrsStatus?: string | null
    fencingStatus?: string | null
    digitalSurvey?: string | null
    description?: string | null
    remarks?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    owner?: OwnerUncheckedCreateNestedOneWithoutPlotInput
    saleInfo?: SaleInfoUncheckedCreateNestedOneWithoutPlotInput
    payments?: PaymentUncheckedCreateNestedManyWithoutPlotInput
    images?: PlotImageUncheckedCreateNestedManyWithoutPlotInput
  }

  export type PlotCreateOrConnectWithoutAuditLogsInput = {
    where: PlotWhereUniqueInput
    create: XOR<PlotCreateWithoutAuditLogsInput, PlotUncheckedCreateWithoutAuditLogsInput>
  }

  export type UserUpsertWithoutAuditLogsInput = {
    update: XOR<UserUpdateWithoutAuditLogsInput, UserUncheckedUpdateWithoutAuditLogsInput>
    create: XOR<UserCreateWithoutAuditLogsInput, UserUncheckedCreateWithoutAuditLogsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutAuditLogsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutAuditLogsInput, UserUncheckedUpdateWithoutAuditLogsInput>
  }

  export type UserUpdateWithoutAuditLogsInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateWithoutAuditLogsInput = {
    id?: StringFieldUpdateOperationsInput | string
    username?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PlotUpsertWithoutAuditLogsInput = {
    update: XOR<PlotUpdateWithoutAuditLogsInput, PlotUncheckedUpdateWithoutAuditLogsInput>
    create: XOR<PlotCreateWithoutAuditLogsInput, PlotUncheckedCreateWithoutAuditLogsInput>
    where?: PlotWhereInput
  }

  export type PlotUpdateToOneWithWhereWithoutAuditLogsInput = {
    where?: PlotWhereInput
    data: XOR<PlotUpdateWithoutAuditLogsInput, PlotUncheckedUpdateWithoutAuditLogsInput>
  }

  export type PlotUpdateWithoutAuditLogsInput = {
    id?: StringFieldUpdateOperationsInput | string
    serialNumber?: StringFieldUpdateOperationsInput | string
    plotNumber?: StringFieldUpdateOperationsInput | string
    plotArea?: NullableStringFieldUpdateOperationsInput | string | null
    surveyNumber?: NullableStringFieldUpdateOperationsInput | string | null
    venture?: NullableStringFieldUpdateOperationsInput | string | null
    plotStatus?: NullableStringFieldUpdateOperationsInput | string | null
    lrsStatus?: NullableStringFieldUpdateOperationsInput | string | null
    fencingStatus?: NullableStringFieldUpdateOperationsInput | string | null
    digitalSurvey?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    owner?: OwnerUpdateOneWithoutPlotNestedInput
    saleInfo?: SaleInfoUpdateOneWithoutPlotNestedInput
    payments?: PaymentUpdateManyWithoutPlotNestedInput
    images?: PlotImageUpdateManyWithoutPlotNestedInput
  }

  export type PlotUncheckedUpdateWithoutAuditLogsInput = {
    id?: StringFieldUpdateOperationsInput | string
    serialNumber?: StringFieldUpdateOperationsInput | string
    plotNumber?: StringFieldUpdateOperationsInput | string
    plotArea?: NullableStringFieldUpdateOperationsInput | string | null
    surveyNumber?: NullableStringFieldUpdateOperationsInput | string | null
    venture?: NullableStringFieldUpdateOperationsInput | string | null
    plotStatus?: NullableStringFieldUpdateOperationsInput | string | null
    lrsStatus?: NullableStringFieldUpdateOperationsInput | string | null
    fencingStatus?: NullableStringFieldUpdateOperationsInput | string | null
    digitalSurvey?: NullableStringFieldUpdateOperationsInput | string | null
    description?: NullableStringFieldUpdateOperationsInput | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    owner?: OwnerUncheckedUpdateOneWithoutPlotNestedInput
    saleInfo?: SaleInfoUncheckedUpdateOneWithoutPlotNestedInput
    payments?: PaymentUncheckedUpdateManyWithoutPlotNestedInput
    images?: PlotImageUncheckedUpdateManyWithoutPlotNestedInput
  }

  export type PaymentCreateManyPlotInput = {
    id?: string
    paymentType: $Enums.PaymentType
    payerName?: string | null
    referenceNumber?: string | null
    amount?: Decimal | DecimalJsLike | number | string | null
    bank?: string | null
    receiptDate?: Date | string | null
    createdAt?: Date | string
  }

  export type PlotImageCreateManyPlotInput = {
    id?: string
    fileName: string
    mimeType: string
    data: Bytes
    fileSize: number
    createdAt?: Date | string
  }

  export type AuditLogCreateManyPlotInput = {
    id?: string
    userId?: string | null
    action: string
    tableName: string
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type PaymentUpdateWithoutPlotInput = {
    id?: StringFieldUpdateOperationsInput | string
    paymentType?: EnumPaymentTypeFieldUpdateOperationsInput | $Enums.PaymentType
    payerName?: NullableStringFieldUpdateOperationsInput | string | null
    referenceNumber?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    bank?: NullableStringFieldUpdateOperationsInput | string | null
    receiptDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentUncheckedUpdateWithoutPlotInput = {
    id?: StringFieldUpdateOperationsInput | string
    paymentType?: EnumPaymentTypeFieldUpdateOperationsInput | $Enums.PaymentType
    payerName?: NullableStringFieldUpdateOperationsInput | string | null
    referenceNumber?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    bank?: NullableStringFieldUpdateOperationsInput | string | null
    receiptDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PaymentUncheckedUpdateManyWithoutPlotInput = {
    id?: StringFieldUpdateOperationsInput | string
    paymentType?: EnumPaymentTypeFieldUpdateOperationsInput | $Enums.PaymentType
    payerName?: NullableStringFieldUpdateOperationsInput | string | null
    referenceNumber?: NullableStringFieldUpdateOperationsInput | string | null
    amount?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    bank?: NullableStringFieldUpdateOperationsInput | string | null
    receiptDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PlotImageUpdateWithoutPlotInput = {
    id?: StringFieldUpdateOperationsInput | string
    fileName?: StringFieldUpdateOperationsInput | string
    mimeType?: StringFieldUpdateOperationsInput | string
    data?: BytesFieldUpdateOperationsInput | Bytes
    fileSize?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PlotImageUncheckedUpdateWithoutPlotInput = {
    id?: StringFieldUpdateOperationsInput | string
    fileName?: StringFieldUpdateOperationsInput | string
    mimeType?: StringFieldUpdateOperationsInput | string
    data?: BytesFieldUpdateOperationsInput | Bytes
    fileSize?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PlotImageUncheckedUpdateManyWithoutPlotInput = {
    id?: StringFieldUpdateOperationsInput | string
    fileName?: StringFieldUpdateOperationsInput | string
    mimeType?: StringFieldUpdateOperationsInput | string
    data?: BytesFieldUpdateOperationsInput | Bytes
    fileSize?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogUpdateWithoutPlotInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    tableName?: StringFieldUpdateOperationsInput | string
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneWithoutAuditLogsNestedInput
  }

  export type AuditLogUncheckedUpdateWithoutPlotInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    action?: StringFieldUpdateOperationsInput | string
    tableName?: StringFieldUpdateOperationsInput | string
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogUncheckedUpdateManyWithoutPlotInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    action?: StringFieldUpdateOperationsInput | string
    tableName?: StringFieldUpdateOperationsInput | string
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogCreateManyUserInput = {
    id?: string
    action: string
    tableName: string
    recordId: string
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type AuditLogUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    tableName?: StringFieldUpdateOperationsInput | string
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    plot?: PlotUpdateOneWithoutAuditLogsNestedInput
  }

  export type AuditLogUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    tableName?: StringFieldUpdateOperationsInput | string
    recordId?: StringFieldUpdateOperationsInput | string
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    tableName?: StringFieldUpdateOperationsInput | string
    recordId?: StringFieldUpdateOperationsInput | string
    details?: NullableJsonNullValueInput | InputJsonValue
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