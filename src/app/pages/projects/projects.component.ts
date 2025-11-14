import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss']
})
export class ProjectsComponent {
  activeIndex: number | null = null;

  toggleCard(index: number) {
    // На десктопе — не трогаем
    if (window.innerWidth > 768) return;

    // На мобилке — переключаем
    this.activeIndex = this.activeIndex === index ? null : index;
  }

  // Опционально: закрывать при смене ориентации
  @HostListener('window:resize')
  onResize() {
    if (window.innerWidth > 768) {
      this.activeIndex = null;
    }
  }
}