export type User = {
  id: string;
  fullName: string;
  email: string;
  authProvider: string;
  emailVerified: boolean;
  isActive: boolean;
  role?: "super_admin" | "user" | string;
  recordingConsent: boolean;
  termsAcceptedAt?: string | null;
  plan?: string;
  organizationId?: string;
  orgRole?: "owner" | "admin" | "member" | string;
  createdAt?: string;
  updatedAt?: string;
};

export type UserListResponse = {
  items: User[];
  total?: number;
  page?: number;
  pageSize?: number;
  totalPages?: number;
};

export type CreateUserInput = {
  fullName: string;
  email: string;
  password?: string;
  authProvider: "email" | "google";
  recordingConsent: boolean;
};


