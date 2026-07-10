export const apiClient = {
  get: async <T,>(resolver: () => T): Promise<T> => Promise.resolve(resolver()),
};
