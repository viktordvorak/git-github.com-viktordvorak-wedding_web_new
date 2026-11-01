import { Component } from '@angular/core';
import { NavigationPageComponent } from '../navigation-page/navigation-page.component';
import { FooterPageComponent } from '../footer-page/footer-page.component';

interface GalleryPhoto {
  src: string;
  alt: string;
}

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [NavigationPageComponent, FooterPageComponent],
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.css']
})
export class GalleryComponent {
  readonly photos: GalleryPhoto[] = [
    {
      src: 'assets/images/gallery/svatba1.jpg',
      alt: 'Fotografie z galerie 1'
    },
    {
      src: 'assets/images/gallery/svatba2.jpg',
      alt: 'Fotografie z galerie 2'
    },
    {
      src: 'assets/images/gallery/svatba3.jpg',
      alt: 'Fotografie z galerie 3'
    },
    {
      src: 'assets/images/gallery/svatba4.jpg',
      alt: 'Fotografie z galerie 4'
    },
    {
      src: 'assets/images/gallery/svatba5.jpg',
      alt: 'Fotografie z galerie 5'
    },
    {
      src: 'assets/images/gallery/svatba6.jpg',
      alt: 'Fotografie z galerie 6'
    },
    {
      src: 'assets/images/gallery/svatba7.jpg',
      alt: 'Fotografie z galerie 7'
    },
    {
      src: 'assets/images/gallery/svatba8.jpg',
      alt: 'Fotografie z galerie 8'
    }
  ];
  selectedPhotoIndex: number | null = null;

  get selectedPhoto(): GalleryPhoto | null {
    if (this.selectedPhotoIndex === null) {
      return null;
    }

    return this.photos[this.selectedPhotoIndex] ?? null;
  }

  openLightbox(index: number): void {
    this.selectedPhotoIndex = index;
  }

  closeLightbox(): void {
    this.selectedPhotoIndex = null;
  }

  showPreviousPhoto(): void {
    if (this.selectedPhotoIndex === null) {
      return;
    }

    this.selectedPhotoIndex =
      this.selectedPhotoIndex === 0 ? this.photos.length - 1 : this.selectedPhotoIndex - 1;
  }

  showNextPhoto(): void {
    if (this.selectedPhotoIndex === null) {
      return;
    }

    this.selectedPhotoIndex =
      this.selectedPhotoIndex === this.photos.length - 1 ? 0 : this.selectedPhotoIndex + 1;
  }
}
