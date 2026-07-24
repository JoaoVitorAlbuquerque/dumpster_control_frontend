export interface Service {
  id: string;
  code: string;
  name: string;
  description?: string;
  category?: string;
  workflowId?: string;
  allowsCitizenRequest: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}
