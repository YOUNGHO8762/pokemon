import axios, {
  type AxiosRequestConfig,
  type CreateAxiosDefaults,
} from 'axios';

class HttpClient {
  private instance;

  constructor(config?: CreateAxiosDefaults) {
    this.instance = axios.create(config);
  }

  public async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const { data } = await this.instance.get<T>(url, config);
    return data;
  }
}

export const httpClient = new HttpClient({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});
