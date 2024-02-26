import { z } from 'zod'
import { GraphQLClient, RequestOptions } from 'graphql-request';
import gql from 'graphql-tag';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  DateTimeISO: { input: string; output: string; }
};

export enum DayOfWeek {
  Friday = 'Friday',
  Monday = 'Monday',
  Saturday = 'Saturday',
  Sunday = 'Sunday',
  Thursday = 'Thursday',
  Tuesday = 'Tuesday',
  Wednesday = 'Wednesday'
}

export type Member = {
  __typename?: 'Member';
  email: Scalars['String']['output'];
  firstName: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  lastName: Scalars['String']['output'];
  position?: Maybe<MemberPosition>;
};

export enum MemberPosition {
  Intermediate = 'Intermediate',
  Intern = 'Intern',
  Junior = 'Junior',
  Senior = 'Senior'
}

export enum MembershipStatus {
  Active = 'Active',
  Inactive = 'Inactive',
  Invited = 'Invited'
}

export type Project = {
  __typename?: 'Project';
  actualEndDate?: Maybe<Scalars['DateTimeISO']['output']>;
  branchUrlPattern?: Maybe<Scalars['String']['output']>;
  expectedEndDate?: Maybe<Scalars['DateTimeISO']['output']>;
  id: Scalars['ID']['output'];
  members: Array<ProjectMember>;
  name: Scalars['String']['output'];
  settings?: Maybe<ProjectSetting>;
  startDate?: Maybe<Scalars['DateTimeISO']['output']>;
  taskUrlPatter?: Maybe<Scalars['String']['output']>;
};

export type ProjectMember = {
  __typename?: 'ProjectMember';
  email?: Maybe<Scalars['String']['output']>;
  firstName?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  isLeader: Scalars['Boolean']['output'];
  isProductOwner: Scalars['Boolean']['output'];
  lastName?: Maybe<Scalars['String']['output']>;
  membershipStatus: MembershipStatus;
  position?: Maybe<MemberPosition>;
};

export type ProjectSetting = {
  __typename?: 'ProjectSetting';
  dailyMeetingAt: Scalars['String']['output'];
  dailyMeetingDuration: Scalars['Float']['output'];
  defaultTotalPointsPerMember: Scalars['Float']['output'];
  durationWk: Scalars['Int']['output'];
  planningDow: DayOfWeek;
  startDow: DayOfWeek;
};

export type Query = {
  __typename?: 'Query';
  member: Member;
  projects: Array<Project>;
};


export type QueryMemberArgs = {
  id: Scalars['ID']['input'];
};

export type GetMemberQueryVariables = Exact<{
  id: Scalars['ID']['input'];
}>;


export type GetMemberQuery = { __typename?: 'Query', member: { __typename?: 'Member', id: string } };


type Properties<T> = Required<{
  [K in keyof T]: z.ZodType<T[K], any, T[K]>;
}>;

type definedNonNullAny = {};

export const isDefinedNonNullAny = (v: any): v is definedNonNullAny => v !== undefined && v !== null;

export const definedNonNullAnySchema = z.any().refine((v) => isDefinedNonNullAny(v));

export const DayOfWeekSchema = z.nativeEnum(DayOfWeek);

export const MemberPositionSchema = z.nativeEnum(MemberPosition);

export const MembershipStatusSchema = z.nativeEnum(MembershipStatus);


export const GetMemberDocument = gql`
    query GetMember($id: ID!) {
  member(id: $id) {
    id
  }
}
    `;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    GetMember(variables: GetMemberQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<GetMemberQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<GetMemberQuery>(GetMemberDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'GetMember', 'query', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;