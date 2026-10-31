import axios, { type AxiosRequestConfig, type AxiosResponse } from 'axios';
const baseUrl = import.meta.env.VITE_BASE_URL;

type Method = 'GET' | 'POST' | 'PUT' | 'DELETE';




async function ApiAxiosRequest<T = any>(
  path: string,
  method: Method = 'GET',
  data: Record<string, any> = {}
): Promise<AxiosResponse<T>> {
  const config: AxiosRequestConfig = {
    url: `${baseUrl}/${path}`,
    method,
    headers: {
      'Content-Type': 'application/json',
    },
    // GET/DELETE use `params`, others use `data`
    ...(method === 'GET' || method === 'DELETE'
      ? { params: data }
      : { data }),
  };

  // Attach token if it exists
  const token = localStorage.getItem('token');
  if (token) {
    config.headers = {
      ...config.headers,
      Authorization: token,
    };
  }

  return axios(config);
}

export default ApiAxiosRequest;