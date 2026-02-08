import { Component, inject, signal } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogTitle, MatDialogContent } from '@angular/material/dialog';

export interface DialogData {
  title: string;
}

export interface Image {
  image: string;
  alt?: string;
}

@Component({
  selector: 'simple-dialog',
  template: `<h2 mat-dialog-title>{{ data.title }}</h2>
    <mat-dialog-content>
      <div class="m-2.5 h-80 flex justify-center items-center">
        <img class="h-full" [src]="imageData()?.image" [alt]="imageData()?.alt || 'No alt text'" />
      </div>
    </mat-dialog-content>`,
  imports: [MatDialogTitle, MatDialogContent],
})
export class SimpleDialogComponent {
  data: DialogData = inject(MAT_DIALOG_DATA);

  isLoading = signal(true);
  imageData = signal<Image | null>(null);

  toggleLoading(loading: boolean) {
    this.isLoading.set(loading);
  }

  updateImage(data: Image) {
    this.imageData.set(data);
  }
}
