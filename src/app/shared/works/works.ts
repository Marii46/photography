import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-works',
  imports: [RouterLink],
  template: `
    <section class="container">
      <div class="head">
        <div>
          <p class="label">Portfolio</p>
          <h2>Explore my photography work.</h2>
        </div>
        <div class="controls">
          <button class="round">‹</button>
          <button class="round">›</button>
          <a routerLink="/portfolio" class="btn">View All Works →</a>
        </div>
      </div>

      <div class="grid">
        @for (work of works; track work.title) {
          <article>
            <img [src]="work.image" [alt]="work.title">
            <div class="info">
              <div>
                <h4>{{ work.title }}</h4>
                <small>{{ work.date }}</small>
              </div>
              <a routerLink="/portfolio">View Project ↗</a>
            </div>
          </article>
        }
      </div>
    </section>
  `,
  styles: `
    section { padding-bottom: 100px; }
    .head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px; padding-bottom: 40px; border-bottom: 1px solid #1c1c1c; }
    .label { color: #666; text-transform: uppercase; margin-bottom: 8px; }
    h2 { font-size: clamp(28px, 3.1vw, 60px); text-transform: uppercase; font-weight: 600; }
    .controls { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; }
    .round { width: 48px; height: 48px; border: 0; border-radius: 50%; background: #1c1c1c; color: #fff; font-size: 24px; cursor: pointer; }
    .btn { padding: 18px 28px; border-radius: 10px; background: #1c1c1c; }
    .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; padding-top: 60px; }
    img { display: block; width: 100%; aspect-ratio: 1; object-fit: cover; border-radius: 16px; }
    .info { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding-top: 20px; }
    h4 { font-weight: 500; margin-bottom: 6px; }
    small { color: #666; }
    .info a { text-transform: uppercase; font-size: 14px; }
    @media (max-width: 900px) {
      section { padding-bottom: 50px; }
      .grid { grid-template-columns: 1fr; }
    }
  `,
})
export class Works {
  works = [
    { title: 'Faces of Resilience', date: 'March 2022', image: 'work-1.png' },
    { title: 'A Wedding Tale', date: 'January 2020', image: 'work-2.png' },
    { title: 'Product Elegance', date: 'January 2020', image: 'work-3.png' },
  ];
}