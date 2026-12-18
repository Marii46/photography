import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  template: `
    <div class="big">DAMIEN</div>
    <footer>
      <div class="container main">
        <h3>Let’s <span>↗</span><br>Work Together</h3>
        @for (col of columns; track col.title) {
          <div>
            <a [routerLink]="col.path"><h4>{{ col.title }}</h4></a>
            @for (item of col.items; track item) { <p>{{ item }}</p> }
          </div>
        }
      </div>
      <div class="container bottom">
        <small>Terms &amp; Conditions · Privacy Policy</small>
        <small>© 2024 Damien Braun Photography. All rights reserved.</small>
      </div>
    </footer>
  `,
  styles: `
    .big { text-align: center; font-size: 15vw; font-weight: 700; line-height: 1; color: #222; }
    footer { border-top: 1px solid #1c1c1c; }
    .main { display: grid; grid-template-columns: 2fr repeat(5, 1fr); gap: 24px; padding-block: 60px; }
    h3 { font-size: 36px; text-transform: uppercase; line-height: 1.4; }
    span { background: #4b2ee8; border-radius: 50px; padding: 0 24px; }
    h4 { font-weight: 500; margin-bottom: 16px; }
    p { color: #777; margin-bottom: 10px; }
    .bottom { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; padding-block: 24px; border-top: 1px solid #1c1c1c; color: #777; }
    @media (max-width: 900px) { .main { grid-template-columns: 1fr 1fr; } h3 { grid-column: 1 / -1; font-size: 28px; } }
  `,
})
export class Footer {
  columns = [
    { title: 'Home', path: '/', items: ['About Me', 'My Works', 'Testimonials'] },
    { title: 'Clients', path: '/', items: ['Klovesto', 'Nukeway', 'Cloven’s', 'MenVol'] },
    { title: 'Portfolio', path: '/portfolio', items: ['Portraits', 'Events', 'Commercial'] },
    { title: 'Services', path: '/services', items: ['Portrait', 'Events', 'Branding'] },
    { title: 'About Me', path: '/about', items: ['Let’s Work Together'] },
  ];
}