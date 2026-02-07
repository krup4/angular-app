import { Directive, ElementRef, Renderer2, input } from '@angular/core';

@Directive({
  selector: '[appHoverHighlight]',
  standalone: true
})
export class HoverHighlightDirective {
  readonly appHoverHighlight = input<string>('#fff7ed');

  constructor(
    private readonly el: ElementRef<HTMLElement>,
    private readonly renderer: Renderer2
  ) {
    this.renderer.listen(this.el.nativeElement, 'mouseenter', () => this.apply());
    this.renderer.listen(this.el.nativeElement, 'mouseleave', () => this.clear());
  }

  private apply(): void {
    this.renderer.setStyle(this.el.nativeElement, 'background', this.appHoverHighlight());
  }

  private clear(): void {
    this.renderer.removeStyle(this.el.nativeElement, 'background');
  }
}
