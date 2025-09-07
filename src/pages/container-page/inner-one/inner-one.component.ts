import {
  Component,
  AfterViewInit,
  ElementRef,
  ViewChild,
  Input,
  PLATFORM_ID,
  Inject,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

declare var tableau: any;
@Component({
  selector: 'app-inner-one',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './inner-one.component.html',
  styleUrl: './inner-one.component.css',
})
export class InnerOneComponent implements AfterViewInit {
  @ViewChild('vizContainer', { static: false }) vizContainerRef!: ElementRef;
  @Input() vizUrl: string | undefined;
  @Input() lazyLoadViz: boolean | undefined;
  hasLoaded: boolean = false;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngAfterViewInit(): void {
    if (this.lazyLoadViz && isPlatformBrowser(this.platformId)) {
      const observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry.isIntersecting && !this.hasLoaded) {
            this.hasLoaded = true;
            this.initViz();
            //  observer.unobserve(entry.target)
          }
        },
        { threshold: 0.1 }
      );
      observer.observe(this.vizContainerRef.nativeElement);
    } else {
      this.initViz(); // eagerly load kara denge
    }
  }

  initViz() {
    if (typeof tableau === 'undefined') {
      console.warn('tableau is defined globally');
      return;
    }
    if (!this.vizUrl || !this.vizContainerRef?.nativeElement) {
      console.warn(
        'Missing vizUrl or container',
        this.vizUrl,
        !this.vizContainerRef?.nativeElement
      );
      return;
    }
    const innerContainerDiv = this.vizContainerRef.nativeElement;
    const options = {
      hideTabs: true,
      width: innerContainerDiv.offsetWidth + 'px',
      height: innerContainerDiv.offsetHeight + 'px',
    };
    new tableau.Viz(innerContainerDiv, this.vizUrl, options);
  }
}
