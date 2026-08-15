import { Directive, ElementRef, AfterViewInit, Input } from '@angular/core';

type RevealVariant = 'up' | 'left' | 'right' | 'zoom';

@Directive({
  selector: '[appReveal]',
})
export class RevealDirective implements AfterViewInit {
  @Input('appReveal') variant: RevealVariant | '' = 'up';

  constructor(private readonly el: ElementRef<HTMLElement>) {}

  ngAfterViewInit(): void {
    const target = this.el.nativeElement;
    target.classList.add(`reveal-${this.variant || 'up'}`);
    if (typeof IntersectionObserver === 'undefined') {
      target.classList.add('revealed');
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            target.classList.add('revealed');
            observer.unobserve(target);
          }
        });
      },
      { threshold: 0.12 }
    );
    observer.observe(target);
  }
}
