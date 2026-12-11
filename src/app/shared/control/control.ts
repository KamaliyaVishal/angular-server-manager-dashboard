import { afterEveryRender, afterNextRender, Component, contentChild, ContentChild, ElementRef, HostBinding, HostListener, inject, input, ViewEncapsulation } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-control',
  styleUrl: './control.css',
  templateUrl: './control.html',
  // Allows styles in this component's CSS to apply globally
  encapsulation: ViewEncapsulation.None,
  //1st way: 
  // Adds the 'control' class to the host element(i.e. app-control) of this component
  host: {
    class: 'control',
    '(click)': 'onClick()',
  },
})
export class Control {

  // 2nd way: Exit to support the backward compatibility with the previous version of Angular, we can use @HostBinding to bind the class property to the host element.
  // @HostBinding('class') controlClass = 'control';

  // 3rd way:  In this case we can use @HostListener to listen to the click event on the host element and call the onClick() method when the event is triggered.
  // @HostListener('click')
  // onClick_listner() {
  //   throw new Error('Method not implemented.');
  // }

  label = input.required<string>();

  // Inject the ElementRef to access the host element of this component
  private eRef = inject(ElementRef);

  // 1st way: Use @ContentChild to get a reference to the input element projected into this component
  //@ContentChild('input') private inputElement?: ElementRef<HTMLInputElement | HTMLTextAreaElement>;

  // 2nd way: Use contentChild.required to get a reference to the input element projected into this component, this is the recommended way to get a reference to the input element projected into this component
  private inputElement = contentChild.required<ElementRef<HTMLInputElement | HTMLTextAreaElement>>('input');

  constructor() {
    // afterNextRender(() => {
    //   // Anywahere the changes occured in Angular app(not only in this component) after the next render of the component, this callback will be called
    //   console.log('Input element:', this.inputElement());
    // });

    // afterEveryRender(() => {
    //   // Anywahere the changes occured in Angular app(not only in this component) after every render of the component, this callback will be called
    //   console.log('Input element after every render:', this.inputElement());
    // });
  }

  onClick() {
    // console.log('Control clicked');

    // Toggle the 'clicked' class on the host element when clicked
    const element = this.eRef.nativeElement as HTMLElement;
    element.classList.toggle('clicked');
    // console.log('Current classes:', element.className);

    // when @ContentChild decorator used
    //console.log('Input element:', this.inputElement);

    // when contentChild function used
    console.log('Input element:', this.inputElement());
  }
}
