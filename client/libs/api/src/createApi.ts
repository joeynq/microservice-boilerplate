import { AxiosRequestConfig } from "axios";
import { API } from "./API.js";
import { TokenMethod } from "./consts.js";
import { Body, Params, PathsWithMethod, SuccessResponse } from "./types.js";
import { apiUrl, downloadUrl, saveAs } from "./utils.js";

interface CreateApiConfig {
  apiEndpoint: string;
  options?: {
    axiosConfig?: AxiosRequestConfig;
    getAccessToken?: () => string;
    tokenMethod?: TokenMethod;
  };
}

export function createApi<Paths>(config: CreateApiConfig) {
  const apiClient = new API(config.apiEndpoint, config.options?.axiosConfig);

  if (config.options?.getAccessToken) {
    apiClient.setAccessToken(
      config.options.getAccessToken,
      config.options.tokenMethod,
    );
  }

  return {
    get client() {
      return apiClient;
    },
    downloadUrl<K extends PathsWithMethod<Paths, "get"> & string>(
      path: K,
      params: Params<Paths, K, "get">,
    ) {
      return downloadUrl(path, params);
    },
    async download<K extends PathsWithMethod<Paths, "get"> & string>(
      path: K,
      params: Params<Paths, K, "get">,
    ) {
      const url = downloadUrl(path, params);
      return apiClient.get<Blob>(url, { responseType: "blob" }).then((res) => {
        const [path, query] = url.split("?");
        const lastSegment = path?.split("/").pop();
        const fileFormat = new URLSearchParams(query).get("format");

        const contentDisposition =
          res.headers["content-disposition"] ||
          res.headers["Content-Disposition"];
        const filename = contentDisposition
          ? contentDisposition.split("filename=")[1]
          : lastSegment
            ? `${lastSegment}.${fileFormat}`
            : `download.${fileFormat}`;
        saveAs(res.data, filename);
      });
    },

    async get<K extends PathsWithMethod<Paths, "get"> & string>(
      path: K,
      params: Params<Paths, K, "get">,
    ) {
      const url = apiUrl(path, params);
      return apiClient.get<SuccessResponse<Paths, K, "get">>(url);
    },
    async post<K extends PathsWithMethod<Paths, "post"> & string>(
      path: K,
      params: Params<Paths, K, "post">,
      data?: Body<Paths, K, "post">,
    ) {
      const url = apiUrl(path, params);
      return apiClient.post<SuccessResponse<Paths, K, "post">>(url, data);
    },
    async put<K extends PathsWithMethod<Paths, "put"> & string>(
      path: K,
      params: Params<Paths, K, "put">,
      data?: Body<Paths, K, "put">,
    ) {
      const url = apiUrl(path, params);
      return apiClient.put<SuccessResponse<Paths, K, "put">>(url, data);
    },
    async delete<K extends PathsWithMethod<Paths, "delete"> & string>(
      path: K,
      params: Params<Paths, K, "delete">,
    ) {
      const url = apiUrl(path, params);
      return apiClient.delete<SuccessResponse<Paths, K, "delete">>(url);
    },
    async patch<K extends PathsWithMethod<Paths, "patch"> & string>(
      path: K,
      params: Params<Paths, K, "patch">,
      data?: Body<Paths, K, "patch">,
    ) {
      const url = apiUrl(path, params);
      return apiClient.patch<SuccessResponse<Paths, K, "patch">>(url, data);
    },
  };
}

export type FetchApi<Paths> = ReturnType<typeof createApi<Paths>>;
