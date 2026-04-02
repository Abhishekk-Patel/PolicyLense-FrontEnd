import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiService } from './services/api.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {

  // Query
  query = '';
  answer = '';
  sources: string[] = [];
  confidence = 0;
  loading = false;

  // Upload
  selectedFile!: File;
  uploading = false;
  uploadSuccess = false;

  // Drag UI
  isDragging = false;

  constructor(private api: ApiService) {}

  // ================= SEARCH =================
  searchPolicy() {
    if (!this.query) return;

    this.loading = true;
    this.answer = '';
    this.sources = [];

    this.api.search(this.query).subscribe({
      next: (res: any) => {
        this.answer = res.answer;
        this.sources = res.sources;
        this.confidence = res.confidence;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        alert('Error fetching response');
      }
    });
  }

  // ================= FILE SELECT =================
  onFileSelect(event: any) {
    this.selectedFile = event.target.files[0];
  }

  // ================= DRAG EVENTS =================
  onDragOver(event: DragEvent) {
    event.preventDefault();
    this.isDragging = true;
  }

  onDragLeave(event: DragEvent) {
    event.preventDefault();
    this.isDragging = false;
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    this.isDragging = false;

    if (event.dataTransfer?.files.length) {
      this.selectedFile = event.dataTransfer.files[0];
    }
  }

  // ================= UPLOAD =================
  uploadFile(event?: Event) {
    event?.stopPropagation();

    if (!this.selectedFile) return;

    this.uploading = true;
    this.uploadSuccess = false;

    this.api.uploadFile(this.selectedFile).subscribe({
      next: () => {
        this.uploading = false;
        this.uploadSuccess = true;
      },
      error: () => {
        this.uploading = false;
        alert('Upload failed');
      }
    });
  }

}