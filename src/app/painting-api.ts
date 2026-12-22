/*
* File: painting-api.ts
* Author: Kazi Máté Benjámin
* Copyright: 2026, Kazi Máté Benjámin
* Group: Szoft II-E
* Date: 2026-12-22
* Github: https://github.com/kadraen/
* Licenc: MIT
*/

import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { map } from 'rxjs';
import { ApiResponse, NewPainting, Painting } from './painting';

export const API_URL = 'http://localhost:8000/api';

@Service()
export class PaintingApi {
  private readonly http = inject(HttpClient);
  private readonly url = `${API_URL}/paintings`;

  list() {
    return httpResource<Painting[]>(() => this.url, {
      parse: (res) => (res as ApiResponse<Painting[]>).data,
    });
  }

  create(painting: NewPainting) {
    return this.http
      .post<ApiResponse<Painting>>(this.url, painting)
      .pipe(map((res) => res.data));
  }
}
