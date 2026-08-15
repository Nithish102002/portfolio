import { Directive, ElementRef, AfterViewInit } from '@angular/core';

@Directive({
  selector: '[appReveal]',
})
export class RevealDirective implements AfterViewInit {
  constructor(private readonly el: ElementRef<HTMLElement>) {}

  ngAfterViewInit(): void {
    const target = this.el.nativeElement;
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
