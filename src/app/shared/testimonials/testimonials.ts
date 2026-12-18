import { Component, inject } from '@angular/core';
import { DataService } from '../data';

@Component({
  selector: 'app-testimonials',
  template: `
    <section class="container">
      <div class="head">
        <div>
          <p class="label">Testimonials</p>
          <h2>What My Clients Say</h2>
          <p class="label total">Total Reviews</p>
          <strong>323</strong>
        </div>
        <div class="controls">
          <button class="round">‹</button>
          <button class="round">›</button>
          <a href="#" class="btn">View All Testimonials →</a>
        </div>
      </div>
      <div class="grid">
        @for (r of reviews; track r.name) {
          <article>
            <div class="top">
              <div>
                <h4>{{ r.name }}</h4>
                <small>USA, California</small>
              </div>
              <div class="social"><a href="#">f</a><a href="#">𝕏</a><a href="#">in</a></div>
            </div>
            <div class="stars">★★★★★</div>
            <p>{{ r.text }}</p>
          </article>
        }
      </div>
    </section>
  `,
  styles: `
    section { padding-bottom: 100px; }
    .head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 16px; padding-bottom: 32px; border-bottom: 1px solid #1c1c1c; }
    .label { color: #666; text-transform: uppercase; margin-bottom: 8px; }
    .total { margin-top: 24px; }
    h2 { font-size: clamp(28px, 3.1vw, 60px); text-transform: uppercase; font-weight: 600; }
    strong { font-size: 24px; font-weight: 500; }
    .controls { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; }
    .round { width: 48px; height: 48px; border: 0; border-radius: 50%; background: #1c1c1c; color: #fff; font-size: 24px; cursor: pointer; }
    .btn { padding: 16px 24px; border-radius: 10px; background: #1c1c1c; }
    .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; padding-top: 50px; }
    article { padding: 28px; border: 1px solid #1c1c1c; border-radius: 16px; background: #0d0d0d; }
    .top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; }
    small { color: #666; }
    .social { display: flex; gap: 6px; }
    .social a { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 50%; background: #1c1c1c; font-size: 13px; }
    .stars { color: #f5b301; margin: 24px 0 12px; }
    article p { color: #999; line-height: 1.6; }
    @media (max-width: 900px) { section { padding-bottom: 50px; } .grid { grid-template-columns: 1fr; } }
  `,
})
export class Testimonials {
  reviews = inject(DataService).getReviews();
}