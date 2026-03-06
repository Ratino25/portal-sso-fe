import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { masterCompanyService } from '@/services/master-company.service';
import {
  CreateMasterCompanyRequest,
  UpdateMasterCompanyRequest,
  GetMasterCompaniesParams,
} from '@/types/master-company.types';

export const useMasterCompanies = (params?: GetMasterCompaniesParams) => {
  return useQuery({
    queryKey: ['master-companies', params],
    queryFn: () => masterCompanyService.getAll(params),
    staleTime: 30000,
  });
};

export const useMasterCompany = (id: string) => {
  return useQuery({
    queryKey: ['master-company', id],
    queryFn: () => masterCompanyService.getById(id),
    enabled: !!id,
  });
};

export const useCreateMasterCompany = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateMasterCompanyRequest) => masterCompanyService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['master-companies'] });
    },
  });
};

export const useUpdateMasterCompany = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateMasterCompanyRequest }) =>
      masterCompanyService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['master-companies'] });
      queryClient.invalidateQueries({ queryKey: ['master-company'] });
    },
  });
};

export const useDeleteMasterCompany = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => masterCompanyService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['master-companies'] });
    },
  });
};
