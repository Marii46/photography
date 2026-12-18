import { Component } from '@angular/core';
import { Faq } from '../../shared/faq/faq';
import { Testimonials } from '../../shared/testimonials/testimonials';

@Component({
  selector: 'app-portfolio',
  imports: [Faq, Testimonials],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.scss',
})
export class Portfolio {
  categories = [
    {
      title: 'Portraits Photography',
      works: [
        { title: 'Faces of Resilience', date: 'March 2022', image: 'portrait-1.png' },
        { title: 'Innocence Unveiled', date: 'January 2020', image: 'portrait-2.png' },
        { title: 'Elegance in Monochrome', date: 'January 2020', image: 'portrait-3.png' },
      ],
    },
    {
      title: 'Events Photography',
      works: [
        { title: 'A Wedding Tale', date: 'September 2021', image: 'event-1.png' },
        { title: 'Corporate Excellence Summit', date: 'November 2019', image: 'event-2.png' },
        { title: 'Festival of Colors', date: 'March 2018', image: 'event-3.png' },
      ],
    },
    {
      title: 'Commercial Photography',
      works: [
        { title: 'Product Elegance', date: 'August 2020', image: 'commercial-1.png' },
        { title: 'Brand Storytelling', date: 'May 2019', image: 'commercial-2.png' },
        { title: 'Culinary Delights', date: 'February 2017', image: 'commercial-3.png' },
      ],
    },
  ];
}