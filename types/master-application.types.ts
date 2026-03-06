export interface MasterApplication {
  id: string;
  application: string;
  linkApp: string;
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

export interface CreateMasterApplicationRequest {
  application: string;
  linkApp: string;
}

export interface UpdateMasterApplicationRequest {
  application: string;
  linkApp: string;
}

export interface GetMasterApplicationsParams {
  pageNumber?: number;
  pageSize?: number;
  searchTerm?: string;
}
