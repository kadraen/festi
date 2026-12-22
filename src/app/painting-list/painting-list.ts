/*
* File: painting-list.ts
* Author: Kazi Máté Benjámin
* Copyright: 2026, Kazi Máté Benjámin
* Group: Szoft II-E
* Date: 2026-12-22
* Github: https://github.com/kadraen/
* Licenc: MIT
*/

import { Component, inject, signal } from '@angular/core';
import { FormField, FormRoot, form, max, maxLength, min, required, validate } from '@angular/forms/signals';
import { firstValueFrom } from 'rxjs';
import { NewPainting } from '../painting';
import { API_URL, PaintingApi } from '../painting-api';

interface PaintingDraft {
  title: string;
  artist: string;
  creation_year: number | null;
  medium: string;
}

interface Message {
  type: 'success' | 'danger';
  text: string;
}

const EMPTY: PaintingDraft = { title: '', artist: '', creation_year: null, medium: '' };
const CURRENT_YEAR = new Date().getFullYear();

@Component({
  imports: [FormRoot, FormField],
  selector: 'app-painting-list',
  styleUrl: './painting-list.css',
  templateUrl: './painting-list.html',
})
export class PaintingList {
  private readonly api = inject(PaintingApi);

  protected readonly apiUrl = API_URL;
  protected readonly currentYear = CURRENT_YEAR;
  protected readonly paintings = this.api.list();
  protected readonly formOpen = signal(false);
  protected readonly message = signal<Message | null>(null);

  private readonly draft = signal<PaintingDraft>({ ...EMPTY });

  protected readonly paintingForm = form(
    this.draft,
    (painting) => {
      required(painting.title, { message: 'kötelező' });
      validate(painting.title, ({ value }) =>
        value() !== '' && value().trim() === ''
          ? { kind: 'blank', message: 'kötelező' }
          : null,
      );
      maxLength(painting.title, 255, { message: 'max. 255 karakter' });
      min(painting.creation_year, 1, { message: 'min. 1' });
      max(painting.creation_year, CURRENT_YEAR, { message: `max. ${CURRENT_YEAR}` });
      validate(painting.creation_year, ({ value }) => {
        const year = value();
        return year !== null && !Number.isInteger(year)
          ? { kind: 'integer', message: 'egész szám kell' }
          : null;
      });
    },
    { submission: { action: () => this.save() } },
  );

  protected openForm(): void {
    this.formOpen.set(true);
    this.message.set(null);
  }

  protected cancel(): void {
    this.paintingForm().reset({ ...EMPTY });
    this.formOpen.set(false);
  }

  private async save(): Promise<void> {
    const draft = this.draft();
    const painting: NewPainting = {
      title: draft.title.trim(),
      artist: draft.artist.trim() || null,
      creation_year: draft.creation_year,
      medium: draft.medium.trim() || null,
    };
    try {
      await firstValueFrom(this.api.create(painting));
      this.message.set({ type: 'success', text: 'felvéve' });
      this.cancel();
      this.paintings.reload();
    } catch {
      this.message.set({ type: 'danger', text: 'nem sikerült menteni' });
    }
  }
}
