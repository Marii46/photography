import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Faq } from '../../shared/faq/faq';

@Component({
  selector: 'app-services',
  imports: [RouterLink, Faq],
  templateUrl: './services.html',
  styleUrl: './services.scss',
})
export class Services {
  services = [
    {
      title: 'Portrait Photography',
      image: 'service-portrait.png',
      text: "Our portrait photography service is all about showcasing your unique personality. Whether you need a professional headshot, a family portrait, or a personal photoshoot, we create images that reflect your true self. We work closely with you to bring out your best angles and expressions, ensuring every portrait tells your story.",
      plans: [
        { name: 'Individual Session', price: '$250', items: ['Ideal for capturing your unique personality and style.', 'Includes a 2-hour photoshoot and 20 professionally edited images.', 'Additional images can be purchased at $10 each.'] },
        { name: 'Family Session', price: '$400', items: ['Perfect for creating lasting memories with your loved ones.', 'Includes a 3-hour photoshoot and 30 professionally edited images.', 'Additional images can be purchased at $10 each.'] },
        { name: 'Couple Session', price: '$300', items: ['Celebrate your love story with an intimate photoshoot.', 'Includes a 2.5-hour photoshoot and 25 professionally edited images.', 'Additional images can be purchased at $10 each.'] },
      ],
    },
    {
      title: 'Events Photography',
      image: 'service-event.png',
      text: "Our event photography service is dedicated to capturing the magic of your special occasions. Whether it's a wedding, corporate event, or milestone celebration, we're there to document every heartfelt moment. We blend into the background, ensuring natural and candid shots that reflect the emotions of the day.",
      plans: [
        { name: 'Wedding Photography', price: '$1,500', items: ['Capture the magic of your special day.', 'Includes full-day coverage, a second photographer, and 300+ professionally edited images.', 'Customizable packages are available to suit your specific wedding needs.'] },
        { name: 'Party Coverage', price: '$800', items: ['Preserve the fun and excitement of your event.', 'Includes up to 4 hours of coverage and 100+ professionally edited images.', 'Additional hours can be added at $150 per hour.'] },
        { name: 'Corporate Events', price: 'Custom Pricing', items: ['Tailored solutions for corporate gatherings, conferences, and seminars.', 'Contact us for a personalized quote based on your event requirements.'] },
      ],
    },
    {
      title: 'Commercial Photography',
      image: 'service-commercial.png',
      text: "In the world of business, a compelling image can make all the difference. Our commercial photography service is designed to enhance your brand's visual identity. We create striking images for your products, services, and marketing campaigns that leave a lasting impact on your audience.",
      plans: [
        { name: 'Product Photography', price: '$500', items: ['Showcase your products in the best light.', 'Includes a half-day photoshoot, 20 professionally edited product images, and high-resolution files.', 'Additional images can be purchased at $20 each.'] },
        { name: 'Real Estate Photography', price: '$700', items: ['Highlight the beauty of your properties.', 'Includes interior and exterior shots, a 2-hour photoshoot, and 25 professionally edited images.', 'Additional images can be purchased at $15 each.'] },
        { name: 'Brand Photography', price: 'Custom Pricing', items: ['Craft a visual narrative that aligns with your brand identity.', 'Contact us to discuss your brand photography needs and receive a personalized quote.'] },
      ],
    },
  ];
}