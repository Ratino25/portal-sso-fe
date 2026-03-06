import { apiClient } from '@/lib/api-client';
import {
  MasterApplication,
  PaginatedResponse,
  CreateMasterApplicationRequest,
  UpdateMasterApplicationRequest,
  GetMasterApplicationsParams,
} from '@/types/master-application.types';

export const masterApplicationService = {
  getAll: async (params?: GetMasterApplicationsParams): Promise<PaginatedResponse<MasterApplication>> => {
    const queryParams = new URLSearchParams();
    if (params?.pageNumber) queryParams.append('PageNumber', params.pageNumber.toString());
    if (params?.pageSize) queryParams.append('PageSize', params.pageSize.toString());
    if (params?.searchTerm) queryParams.append('SearchTerm', params.searchTerm);

    const response = await apiClient.get<PaginatedResponse<MasterApplication>>(
      `/api/MasterApplication?${queryParams.toString()}`
    );
    return response.data;
  },

  getById: async (id: string): Promise<MasterApplication> => {
    const response = await apiClient.get<MasterApplication>(`/api/MasterApplication/${id}`);
    return response.data;
  },

  create: async (data: CreateMasterApplicationRequest): Promise<MasterApplication> => {
    const response = await apiClient.post<MasterApplication>('/api/MasterApplication', data);
    return response.data;
  },

  update: async (id: string, data: UpdateMasterApplicationRequest): Promise<void> => {
    await apiClient.put(`/api/MasterApplication/${id}`, data);
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/api/MasterApplication/${id}`);
  },
};
