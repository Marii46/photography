import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Works } from '../../shared/works/works';
import { Faq } from '../../shared/faq/faq';
import { Testimonials } from '../../shared/testimonials/testimonials';

@Component({
  selector: 'app-home',
  imports: [RouterLink, Works, Faq, Testimonials],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  tags = ['Event Photography', 'Commercial Photography', 'Product Photography',
    'Wedding Photography', 'Landscape Photography', 'Branding Photography', 'Portrait Photography'];

  highlights = [
    'Coverage for weddings, parties, corporate functions, and more.',
    'Skilled photographers who know how to seize the moment.',
    'A mix of candid and posed shots for a comprehensive story.',
    "Quick turnaround for you to relive the day's highlights.",
  ];
}