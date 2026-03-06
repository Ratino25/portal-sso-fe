export interface MasterCompany {
  id: string;
  company: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  hasPrevious: boolean;
  hasNext: boolean;
}

export interface CreateMasterCompanyRequest {
  company: string;
}

export interface UpdateMasterCompanyRequest {
  company: string;
}

export interface GetMasterCompaniesParams {
  pageNumber?: number;
  pageSize?: number;
  searchTerm?: string;
}
