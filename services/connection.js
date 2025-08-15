export const checkConnectionStatus = async () => {
  const config = useRuntimeConfig();
  const path = config.public.backendBase + "check-redis";

  return useFetch(path);
};
