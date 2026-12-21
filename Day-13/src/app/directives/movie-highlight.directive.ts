import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({ selector: '[appMovieHighlight]' })
export class MovieHighlightDirective {
  private original = '';
  constructor(private el: ElementRef<HTMLElement>) {}

  @HostListener('mouseenter') enter() {
    this.original = this.el.nativeElement.style.backgroundColor;
    this.el.nativeElement.style.backgroundColor = '#fff3cd';
  }
  @HostListener('mouseleave') leave() {
    this.el.nativeElement.style.backgroundColor = this.original;
  }
}
