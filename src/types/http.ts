import {Request} from "express";

export type TypedRequestBody<T> = Request<unknown, unknown, T, unknown>;
export type TypedRequestQuery<Q> = Request<unknown, unknown, unknown, Q>;
export type TypedRequest<TParams, Tbody, TQuery> = Request<TParams, unknown, Tbody, TQuery>;