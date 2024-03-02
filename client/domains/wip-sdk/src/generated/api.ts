import { GraphQLClient, RequestOptions } from 'graphql-request';
import { gql } from 'graphql-tag';
export type Maybe<T> = T;
export type InputMaybe<T> = T;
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

export type Connector = {
  description?: Maybe<Scalars['String']['output']>;
  endpointPrefix: Scalars['String']['output'];
  endpoints: ConnectorEndpoints;
  logoUrl?: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
  presetBaseUrl: Scalars['String']['output'];
  presetUserName?: Maybe<Scalars['String']['output']>;
  taskUrlPattern: Scalars['String']['output'];
  title: Scalars['String']['output'];
};

export type ConnectorEndpoints = {
  projects: Scalars['String']['output'];
  tasks: Scalars['String']['output'];
};

export type ConnectorInit = {
  baseUrl: Scalars['String']['input'];
  password: Scalars['String']['input'];
  username: Scalars['String']['input'];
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
  email?: Maybe<Scalars['String']['output']>;
  firstName?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  lastName?: Maybe<Scalars['String']['output']>;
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

export type Mutation = {
  createProject: Project;
};


export type MutationCreateProjectArgs = {
  payload: ProjectCreate;
};

export type Project = {
  actualEndDate?: Maybe<Scalars['DateTimeISO']['output']>;
  branchUrlPattern?: Maybe<Scalars['String']['output']>;
  expectedEndDate?: Maybe<Scalars['DateTimeISO']['output']>;
  id: Scalars['ID']['output'];
  members: Array<ProjectMember>;
  name: Scalars['String']['output'];
  settings?: Maybe<ProjectSetting>;
  startDate?: Maybe<Scalars['DateTimeISO']['output']>;
};

export type ProjectCreate = {
  name: Scalars['String']['input'];
  settings?: InputMaybe<ProjectCreateSetting>;
};

export type ProjectCreateSetting = {
  pmsEndpoint: Scalars['String']['input'];
  pmsProvider: Scalars['String']['input'];
  taskUrlPattern: Scalars['String']['input'];
};

export type ProjectFilter = {
  keyword?: InputMaybe<Scalars['String']['input']>;
  leaderId?: InputMaybe<Scalars['ID']['input']>;
  memberId?: InputMaybe<Scalars['ID']['input']>;
  ownerId?: InputMaybe<Scalars['ID']['input']>;
};

export type ProjectMember = {
  email?: Maybe<Scalars['String']['output']>;
  firstName?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  isLeader: Scalars['Boolean']['output'];
  isProductOwner: Scalars['Boolean']['output'];
  lastName?: Maybe<Scalars['String']['output']>;
  membershipStatus: MembershipStatus;
  position?: Maybe<MemberPosition>;
};

export type ProjectPaging = {
  limit?: Scalars['Int']['input'];
  offset?: Scalars['Int']['input'];
  page?: Scalars['Int']['input'];
  size?: Scalars['Int']['input'];
  sort?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type ProjectSetting = {
  dailyMeetingAt: Scalars['String']['output'];
  dailyMeetingDuration: Scalars['Float']['output'];
  defaultTotalPointsPerMember: Scalars['Float']['output'];
  durationWk: Scalars['Int']['output'];
  planningDow: DayOfWeek;
  startDow: DayOfWeek;
};

export type Query = {
  connectors: Array<Connector>;
  fetchProjects: Array<Project>;
  member: Member;
  projects: Array<Project>;
};


export type QueryFetchProjectsArgs = {
  connectorName: Scalars['String']['input'];
  initials: ConnectorInit;
};


export type QueryMemberArgs = {
  id: Scalars['ID']['input'];
};


export type QueryProjectsArgs = {
  filter?: InputMaybe<ProjectFilter>;
  paging?: InputMaybe<ProjectPaging>;
};

export type CreateProjectMutationVariables = Exact<{
  input: ProjectCreate;
}>;


export type CreateProjectMutation = { createProject: { id: string, name: string, startDate?: string, expectedEndDate?: string, actualEndDate?: string, settings?: { durationWk: number, startDow: DayOfWeek, planningDow: DayOfWeek, dailyMeetingAt: string, dailyMeetingDuration: number, defaultTotalPointsPerMember: number } } };

export type GetMemberQueryVariables = Exact<{
  id: Scalars['ID']['input'];
}>;


export type GetMemberQuery = { member: { id: string, firstName?: string, lastName?: string, email?: string, position?: MemberPosition } };

export type GetMemberProjectsQueryVariables = Exact<{
  filter?: InputMaybe<ProjectFilter>;
}>;


export type GetMemberProjectsQuery = { projects: Array<{ id: string, name: string, settings?: { durationWk: number, startDow: DayOfWeek, planningDow: DayOfWeek, dailyMeetingAt: string, dailyMeetingDuration: number, defaultTotalPointsPerMember: number } }> };

export type GetProjectsFromSourceQueryVariables = Exact<{
  connector: Scalars['String']['input'];
  init: ConnectorInit;
}>;


export type GetProjectsFromSourceQuery = { fetchProjects: Array<{ id: string, name: string }> };

export type GetSupportConnectorsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetSupportConnectorsQuery = { connectors: Array<{ name: string, title: string, description?: string, logoUrl?: string, presetUserName?: string, presetBaseUrl: string, taskUrlPattern: string, endpointPrefix: string, endpoints: { projects: string, tasks: string } }> };


export const CreateProjectDocument = gql`
    mutation createProject($input: ProjectCreate!) {
  createProject(payload: $input) {
    id
    name
    settings {
      durationWk
      startDow
      planningDow
      dailyMeetingAt
      dailyMeetingDuration
      defaultTotalPointsPerMember
    }
    startDate
    expectedEndDate
    actualEndDate
  }
}
    `;
export const GetMemberDocument = gql`
    query getMember($id: ID!) {
  member(id: $id) {
    id
    firstName
    lastName
    email
    position
  }
}
    `;
export const GetMemberProjectsDocument = gql`
    query getMemberProjects($filter: ProjectFilter) {
  projects(filter: $filter) {
    id
    name
    settings {
      durationWk
      startDow
      planningDow
      dailyMeetingAt
      dailyMeetingDuration
      defaultTotalPointsPerMember
    }
  }
}
    `;
export const GetProjectsFromSourceDocument = gql`
    query getProjectsFromSource($connector: String!, $init: ConnectorInit!) {
  fetchProjects(connectorName: $connector, initials: $init) {
    id
    name
  }
}
    `;
export const GetSupportConnectorsDocument = gql`
    query getSupportConnectors {
  connectors {
    name
    title
    description
    logoUrl
    presetUserName
    presetBaseUrl
    taskUrlPattern
    endpointPrefix
    endpoints {
      projects
      tasks
    }
  }
}
    `;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    createProject(variables: CreateProjectMutationVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<CreateProjectMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreateProjectMutation>(CreateProjectDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'createProject', 'mutation', variables);
    },
    getMember(variables: GetMemberQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<GetMemberQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<GetMemberQuery>(GetMemberDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'getMember', 'query', variables);
    },
    getMemberProjects(variables?: GetMemberProjectsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<GetMemberProjectsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<GetMemberProjectsQuery>(GetMemberProjectsDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'getMemberProjects', 'query', variables);
    },
    getProjectsFromSource(variables: GetProjectsFromSourceQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<GetProjectsFromSourceQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<GetProjectsFromSourceQuery>(GetProjectsFromSourceDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'getProjectsFromSource', 'query', variables);
    },
    getSupportConnectors(variables?: GetSupportConnectorsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<GetSupportConnectorsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<GetSupportConnectorsQuery>(GetSupportConnectorsDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'getSupportConnectors', 'query', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;