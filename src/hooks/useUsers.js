import { useQuery } from '@tanstack/react-query';
import { fetchUsers } from '../api/list';

export const useUsers = () => {
  return useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
    staleTime: 3 * 60 * 1000,
    cacheTime: 10 * 60 * 1000,
  });
};
