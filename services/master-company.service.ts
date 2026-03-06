import { apiClient } from '@/lib/api-client';
import {
  MasterCompany,
  PaginatedResponse,
  CreateMasterCompanyRequest,
  UpdateMasterCompanyRequest,
  GetMasterCompaniesParams,
} from '@/types/master-company.types';

export const masterCompanyService = {
  getAll: async (params?: GetMasterCompaniesParams): Promise<PaginatedResponse<MasterCompany>> => {
    const queryParams = new URLSearchParams();
    if (params?.pageNumber) queryParams.append('PageNumber', params.pageNumber.toString());
    if (params?.pageSize) queryParams.append('PageSize', params.pageSize.toString());
    if (params?.searchTerm) queryParams.append('SearchTerm', params.searchTerm);

    const response = await apiClient.get<PaginatedResponse<MasterCompany>>(
      `/api/MasterCompany?${queryParams.toString()}`
    );
    return response.data;
  },

  getById: async (id: string): Promise<MasterCompany> => {
    const response = await apiClient.get<MasterCompany>(`/api/MasterCompany/${id}`);
    return response.data;
  },

  create: async (data: CreateMasterCompanyRequest): Promise<MasterCompany> => {
    const response = await apiClient.post<MasterCompany>('/api/MasterCompany', data);
    return response.data;
  },

  update: async (id: string, data: UpdateMasterCompanyRequest): Promise<void> => {
    await apiClient.put(`/api/MasterCompany/${id}`, data);
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/api/MasterCompany/${id}`);
  },
};
