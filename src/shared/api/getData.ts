import { AxiosInstance } from "axios";

export async function getData<T>(
  client: AxiosInstance,
  source: string = "/forecast",
  params: Record<string, unknown>,
) {
  const { data } = await client.get<T>(source, { params });

  return data;
}
