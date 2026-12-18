import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  template: `
    <div class="big">DAMIEN</div>

    <ul class="tags">
      @for (tag of tags; track tag) { <li><b>✴</b>{{ tag }}</li> }
    </ul>

    <footer>
      <div class="middle">
        <div class="container main">
          <div class="intro">
            <p class="slogan">A more meaningful home for photography</p>
            <h3>Let’s <span>↗</span><br>Work Together</h3>
          </div>
          @for (col of columns; track col.title) {
            <div class="col">
              <h4><a [routerLink]="col.path">{{ col.title }}</a></h4>
              @for (item of col.items; track item) { <p>{{ item }}</p> }
            </div>
          }
        </div>
      </div>

      <div class="container bottom">
        <small>Terms &amp; Conditions &nbsp;|&nbsp; Privacy Policy</small>
        <div class="social"><a href="#">f</a><a href="#">𝕏</a><a href="#">in</a></div>
        <small>© 2024 Damien Braun Photography. All rights reserved.</small>
      </div>
    </footer>
  `,
  styles: `
    .big { text-align: right; width: min(84%, 1600px); margin-inline: auto; font-size: 12vw; font-weight: 700; line-height: 1.2; color: #222; }
    .tags { display: flex; gap: 32px; overflow: hidden; white-space: nowrap; list-style: none; padding: 16px 0; background: #111; border-block: 1px solid #1c1c1c; text-transform: uppercase; font-size: 14px; color: #aaa; }
    b { color: #a78bfa; font-size: 20px; margin-right: 8px; }
    .middle { position: relative; border-bottom: 1px solid #1c1c1c; }
    .middle::before, .middle::after { content: ''; position: absolute; top: 50%; translate: 0 -50%; width: 5%; height: 110px; background: repeating-linear-gradient(#222 0 22px, transparent 22px 44px); }
    .middle::before { left: 0; }
    .middle::after { right: 0; }
    .main { display: grid; grid-template-columns: 2.5fr repeat(4, 1fr); }
    .intro, .col { padding: 50px 24px; }
    .col { border-left: 1px solid #1c1c1c; }
    .slogan { text-transform: uppercase; margin-bottom: 40px; }
    h3 { font-size: clamp(28px, 2.5vw, 48px); font-weight: 500; text-transform: uppercase; line-height: 1.5; }
    span { background: #4b2ee8; border-radius: 50px; padding: 0 28px; }
    h4 { font-weight: 400; text-transform: uppercase; color: #777; margin-bottom: 24px; }
    p { color: #777; }
    .col p { color: #fff; text-transform: uppercase; font-size: 14px; margin-bottom: 14px; }
    .bottom { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px; padding-block: 24px; color: #777; }
    .social { display: flex; gap: 10px; }
    .social a { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; background: #1c1c1c; color: #fff; }
    @media (max-width: 900px) {
      .main { grid-template-columns: 1fr 1fr; }
      .intro { grid-column: 1 / -1; padding-inline: 0; }
      .col { border: 0; padding: 20px 0; }
      .middle::before, .middle::after { display: none; }
    }
  `,
})
export class Footer {
  tags = ['Event Photography', 'Commercial Photography', 'Product Photography',
    'Wedding Photography', 'Landscape Photography', 'Branding Photography', 'Portrait Photography'];

  columns = [
    { title: 'Home', path: '/', items: ['About Me', 'My Works', 'Testimonials'] },
    { title: 'Clients', path: '/', items: ['Klovesto', 'Nukeway', 'Cloven’s', 'MenVol'] },
    { title: 'Portfolio', path: '/portfolio', items: ['Events', 'Portrait', 'Branding', 'Commerciale', 'Wedding'] },
    { title: 'Services', path: '/services', items: ['Portraits', 'Events', 'Commercial'] },
  ];
}