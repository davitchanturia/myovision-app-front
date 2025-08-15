export const getDefaultConfig = async () => {
  const config = useRuntimeConfig();
  const path = config.public.backendBase + "get-config-schema";

  return useFetch(path);
};
