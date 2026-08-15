import { Directive, ElementRef, Input, AfterViewInit, inject } from '@angular/core';

@Directive({
  selector: '[appCountUp]',
})
export class CountUpDirective implements AfterViewInit {
  @Input('appCountUp') target = 0;
  @Input() suffix = '';

  private readonly el = inject(ElementRef<HTMLElement>);
  private started = false;

  ngAfterViewInit(): void {
    if (typeof IntersectionObserver === 'undefined') {
      this.animate();
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.animate();
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(this.el.nativeElement);
  }

  private animate(): void {
    if (this.started) {
      return;
    }
    this.started = true;
    const start = performance.now();
    const duration = 1300;
    const tick = (now: number): void => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      this.el.nativeElement.textContent = Math.round(this.target * eased) + this.suffix;
      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    };
    requestAnimationFrame(tick);
  }
}
