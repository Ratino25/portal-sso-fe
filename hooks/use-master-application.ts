import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { masterApplicationService } from '@/services/master-application.service';
import {
  CreateMasterApplicationRequest,
  UpdateMasterApplicationRequest,
  GetMasterApplicationsParams,
} from '@/types/master-application.types';

export const useMasterApplications = (params?: GetMasterApplicationsParams) => {
  return useQuery({
    queryKey: ['master-applications', params],
    queryFn: () => masterApplicationService.getAll(params),
    staleTime: 30000,
  });
};

export const useMasterApplication = (id: string) => {
  return useQuery({
    queryKey: ['master-application', id],
    queryFn: () => masterApplicationService.getById(id),
    enabled: !!id,
  });
};

export const useCreateMasterApplication = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateMasterApplicationRequest) => masterApplicationService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['master-applications'] });
    },
  });
};

export const useUpdateMasterApplication = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateMasterApplicationRequest }) =>
      masterApplicationService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['master-applications'] });
      queryClient.invalidateQueries({ queryKey: ['master-application'] });
    },
  });
};

export const useDeleteMasterApplication = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => masterApplicationService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['master-applications'] });
    },
  });
};
