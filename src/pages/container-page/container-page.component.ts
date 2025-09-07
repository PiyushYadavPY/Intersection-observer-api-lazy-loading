import {
  Component,
  ViewChild,
  ElementRef,
  AfterViewInit,
  Inject,
  PLATFORM_ID,
  ChangeDetectorRef,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { InnerOneComponent } from './inner-one/inner-one.component';
import { InnerTwoComponent } from './inner-two/inner-two.component';
import { containerGroups } from '../../data/container-group-data';
@Component({
  selector: 'app-container-page',
  standalone: true,
  imports: [InnerOneComponent, InnerTwoComponent, CommonModule],
  templateUrl: './container-page.component.html',
  styleUrl: './container-page.component.css',
})
export class ContainerPageComponent implements AfterViewInit {
  @ViewChild('scrollTrigger') scrollTrigger!: ElementRef;
  loadedGroups: any[] = [];
  currentIndex = 0;
  nextGroupSize = 2;
  isLoading = false;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private cdRef: ChangeDetectorRef
  ) {}

  ngAfterViewInit(): void {
    this.loadNextGroup();
    setTimeout(() => {
      this.setupScrollObserver();
    }, 100);
  }

  private setupScrollObserver() {
    if (!isPlatformBrowser(this.platformId)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting && !this.isLoading) {
          this.loadNextGroup();
        }
      },
      { threshold: 0, rootMargin: '300px 0px' }
    );
    if (this.scrollTrigger?.nativeElement) {
      observer.observe(this.scrollTrigger.nativeElement);
    }
  }

  loadNextGroup() {
    if (this.currentIndex >= containerGroups.length) return;

    this.isLoading = true;
    this.cdRef.detectChanges();

    setTimeout(() => {
      const nextGroup = containerGroups.slice(

        this.currentIndex,
        this.currentIndex + this.nextGroupSize
      );

      this.loadedGroups = [...this.loadedGroups, ...nextGroup]; //0,1   2,3
      this.currentIndex += this.nextGroupSize; //
      this.isLoading = false;
      this.cdRef.detectChanges();
    }, 500);
  }
}
