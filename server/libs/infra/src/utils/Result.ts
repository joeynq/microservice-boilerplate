import {
  IManyResult,
  IPaginationResult,
  ISingleResult,
  ManyResult,
  PaginationResult,
  SingleResult,
} from "../models";

export class Result {
  static single<T>(data: T): ISingleResult<T> {
    return new SingleResult(data);
  }

  static empty(): void {
    return undefined;
  }

  static multiple<T>(
    data: T[],
    total: number,
    paging: { page: number; limit: number },
  ): IPaginationResult<T>;
  static multiple<T>(data: T[]): IManyResult<T>;
  static multiple<T>(
    data: T[],
    total?: number,
    paging?: { page: number; limit: number },
  ) {
    if (total && paging) {
      return new PaginationResult(data, total, paging.page, paging.limit);
    } else {
      return new ManyResult(data, data.length);
    }
  }
}
