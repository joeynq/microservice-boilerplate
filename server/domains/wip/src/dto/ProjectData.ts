export interface ProjectData {
  name: string;
  ownerId: string;
  settings?: {
    pmsProvider: string;
    taskUrlPattern: string;
    pmsEndpoint: string;
  };
}
