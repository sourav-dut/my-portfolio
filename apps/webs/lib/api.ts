import { api } from "@/lib/axios";

export interface ContactPayload {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

export const ContactService = {
  async create(data: any) {
    const response = await api.post("/api/contact", data);
    return response.data;
  },
};