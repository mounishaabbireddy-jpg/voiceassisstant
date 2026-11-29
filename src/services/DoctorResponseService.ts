import { ConversationRecord, DoctorResponse } from '@/types';
import { StorageService } from './StorageService';

export const DoctorResponseService = {
  saveAndApproveResponse(conversationId: string, response: DoctorResponse): ConversationRecord | null {
    const existing = StorageService.getConversationById(conversationId);
    if (!existing) return null;

    const updated: ConversationRecord = {
      ...existing,
      doctorResponse: {
        ...response,
        approved: true,
        approvedAt: new Date().toISOString(),
      },
      status: 'Completed',
      updatedAt: new Date().toISOString(),
    };

    StorageService.saveConversation(updated);
    return updated;
  },
};
