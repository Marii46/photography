import { Component } from '@angular/core';
import { Testimonials } from '../../shared/testimonials/testimonials';

@Component({
  selector: 'app-about',
  imports: [Testimonials],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  stats = [
    { value: '15+', label: 'Years in Business' },
    { value: '500+', label: 'Happy Clients' },
    { value: '10+', label: 'Photography Awards' },
    { value: '05+', label: 'International Shoots' },
    { value: '10,000+', label: 'Social Media Followers' },
    { value: '90%', label: 'Client Retention Rate' },
  ];

  biography = [
    "Damien Braun's love affair with photography began at a young age, nurtured by the captivating landscapes and vibrant cultures surrounding him in the heart of the USA. His passion for storytelling through imagery led him to embark on a photography journey that has spanned over 15 years.",
    'Driven by an insatiable curiosity to explore the beauty in everyday moments, Damien has honed his craft meticulously. His background in digital media provided him with a solid foundation, but it’s his keen eye for detail and an innate ability to capture raw emotions that truly set him apart.',
    "Damien's journey is more than just taking pictures; it's about capturing the essence of the human spirit, the fleeting magic of nature, and the emotions that define our lives. With each click of his camera, he weaves stories that transcend time and space.",
  ];

  timeline = [
    { year: 2005, text: 'In 2005, Damien acquired his first camera, igniting his passion for photography. He started experimenting with landscapes and candid shots, marking the beginning of his visual storytelling journey.' },
    { year: 2010, text: 'Damien pursued a degree in Fine Arts with a focus on photography, refining his technical skills and artistic sensibilities.' },
    { year: 2012, text: 'In 2012, Damien held his first solo exhibition, showcasing his unique perspective on nature and people through his lens.' },
    { year: 2015, text: 'Damien officially launched his photography business in 2015, offering portrait, event, and commercial photography services.' },
    { year: 2017, text: "Damien's work took him beyond the USA, capturing breathtaking scenes and cultures from around the world." },
    { year: 2020, text: "In 2020, Damien's dedication and creativity earned him several prestigious photography awards, solidifying his position as a visionary photographer." },
  ];
}