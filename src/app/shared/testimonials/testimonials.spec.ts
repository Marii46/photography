import { Component } from '@angular/core';

@Component({
  selector: 'app-testimonials',
  template: `
    <section class="container">
      <div class="head">
        <div>
          <p class="label">Testimonials</p>
          <h2>What My Clients Say</h2>
        </div>
        <span class="total">Total Reviews: 323</span>
      </div>
      <div class="grid">
        @for (r of reviews; track r.name) {
          <article>
            <h4>{{ r.name }}</h4>
            <small>USA, California</small>
            <div class="stars">★★★★★</div>
            <p>{{ r.text }}</p>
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
    .total { padding: 18px 28px; border-radius: 10px; background: #1c1c1c; }
    .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; padding-top: 50px; }
    article { padding: 32px; border: 1px solid #1c1c1c; border-radius: 16px; }
    small { color: #666; }
    .stars { color: #f5b301; margin: 24px 0 12px; }
    p:not(.label) { color: #999; line-height: 1.6; }
    @media (max-width: 900px) { section { padding-bottom: 50px; } .grid { grid-template-columns: 1fr; } }
  `,
})
export class Testimonials {
  reviews = [
    { name: 'Emily Johnson', text: "Damien's photography doesn't just capture moments; it captures emotions. His work is simply mesmerizing." },
    { name: 'John Smith', text: 'Damien has an incredible talent for making every event feel effortless, and the results speak for themselves.' },
    { name: 'Samantha Davis', text: "I was blown away by Damien's ability to capture the essence of our wedding day. His photographs are our cherished memories." },
  ];
}