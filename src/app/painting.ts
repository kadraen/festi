export interface Painting {
  id: number;
  title: string;
  artist: string | null;
  creation_year: number | null;
  medium: string | null;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
}
