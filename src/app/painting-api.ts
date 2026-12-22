import { httpResource } from '@angular/common/http';
import { Service } from '@angular/core';
import { ApiResponse, Painting } from './painting';

export const API_URL = 'http://localhost:8000/api';

@Service()
export class PaintingApi {
  private readonly url = `${API_URL}/paintings`;

  list() {
    return httpResource<Painting[]>(() => this.url, {
      parse: (res) => (res as ApiResponse<Painting[]>).data,
    });
  }
}
