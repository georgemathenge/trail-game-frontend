// src/services/game.service.ts
import { PaginatedResponse } from "@/types";
import { GameTemplate } from "@/types/game.types";
import { apiClient } from '@/lib/api-client';

// 1. You MUST add the 'class' keyword here
export class GameService {
  async getGameTemplates(page: number = 1, limit: number = 10): Promise<PaginatedResponse<GameTemplate>> {
    try {
  
      const response = await apiClient.get<PaginatedResponse<GameTemplate>>(
        `/game-templates`
      );
    
      return response.data || { items: [], total: 0, page, limit, totalPages: 0 };
    } catch (error) {
      console.error('Failed to fetch templates:', error);
      return { items: [], total: 0, page, limit, totalPages: 0 };
    }
  }
}

export const gameService = new GameService();