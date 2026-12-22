import { Component, inject } from '@angular/core';
import { API_URL, PaintingApi } from '../painting-api';

@Component({
  imports: [],
  selector: 'app-painting-list',
  styleUrl: './painting-list.css',
  templateUrl: './painting-list.html',
})
export class PaintingList {
  private readonly api = inject(PaintingApi);

  protected readonly apiUrl = API_URL;
  protected readonly paintings = this.api.list();
}
