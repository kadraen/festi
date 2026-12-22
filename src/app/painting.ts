/*
* File: painting.ts
* Author: Kazi Máté Benjámin
* Copyright: 2026, Kazi Máté Benjámin
* Group: Szoft II-E
* Date: 2026-12-22
* Github: https://github.com/kadraen/
* Licenc: MIT
*/

export interface Painting {
  id: number;
  title: string;
  artist: string | null;
  creation_year: number | null;
  medium: string | null;
}

export type NewPainting = Omit<Painting, 'id'>;

export interface ApiResponse<T> {
  success: boolean;
  data: T;
}
