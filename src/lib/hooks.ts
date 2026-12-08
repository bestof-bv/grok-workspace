import { useMutation, useQuery } from '@tanstack/react-query';
import { api, CreateReportPayload } from './api';

export function useProjects() {
  return useQuery({ queryKey: ['projects'], queryFn: api.listProjects });
}
export function useSchema(projectId: string) {
  return useQuery({ queryKey: ['schema', projectId], queryFn: () => api.getSchema(projectId), enabled: !!projectId });
}
export function useMeasurements(projectId: string) {
  return useQuery({ queryKey: ['measurements', projectId], queryFn: () => api.getMeasurements(projectId), enabled: !!projectId });
}
export function useCreateReport() {
  return useMutation({
    mutationFn: ({ projectId, payload }: { projectId: string; payload: CreateReportPayload }) =>
      api.createReport(projectId, payload),
  });
}
export function useReport(id: string) {
  return useQuery({ queryKey: ['report', id], queryFn: () => api.getReport(id), enabled: !!id });
}
