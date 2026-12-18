import { Component } from '@angular/core';

@Component({
  selector: 'app-faq',
  template: `
    <section class="container">
      <div class="head">
        <p class="label">FAQ’s</p>
        <h2>Frequently Asked Questions</h2>
      </div>

      <div class="grid">
        @for (column of columns; track $index) {
          <div class="column">
            @for (item of column; track item.q) {
              <details>
                <summary>{{ item.q }}</summary>
                <p>{{ item.a }}</p>
              </details>
            }
          </div>
        }
      </div>
    </section>
  `,
  styles: `
    section { padding-bottom: 100px; }
    .head { padding-bottom: 40px; border-bottom: 1px solid #1c1c1c; }
    .label { color: #666; text-transform: uppercase; margin-bottom: 8px; }
    h2 { font-size: clamp(28px, 3.1vw, 60px); text-transform: uppercase; font-weight: 600; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; }
    .column + .column { border-left: 1px solid #1c1c1c; }
    details { padding: 32px 24px; border-bottom: 1px solid #1c1c1c; }
    summary { display: flex; justify-content: space-between; align-items: center; gap: 16px; list-style: none; cursor: pointer; text-transform: uppercase; }
    summary::-webkit-details-marker { display: none; }
    summary::after { content: '⌄'; font-size: 22px; }
    details[open] summary::after { content: '⌃'; }
    p { color: #777; line-height: 1.6; padding-top: 16px; }
    @media (max-width: 900px) {
      section { padding-bottom: 50px; }
      .grid { grid-template-columns: 1fr; }
      .column + .column { border-left: 0; }
    }
  `,
})
export class Faq {
  columns = [
    [
      { q: 'What type of photography do you specialize in?', a: 'I specialize in [Portrait, Landscape, Event, etc.] photography, capturing moments that tell unique stories.' },
      { q: 'How can I book a photography session with you?', a: 'You can book a session through the Contact page.' },
      { q: 'What equipment do you use for your photography?', a: 'I use professional cameras, lenses and lighting.' },
      { q: 'Can I request a specific location for a shoot?', a: 'Yes, we can discuss the location before the session.' },
    ],
    [
      { q: 'What is your editing process like?', a: 'Each photo is selected and carefully retouched.' },
      { q: 'Are digital files included in your photography packages?', a: 'Please contact me for package details.' },
      { q: 'Do you offer prints of your photographs?', a: "Yes, prints are available for purchase. Explore the 'Prints' section for more details on sizes and pricing." },
      { q: 'How long does it take to receive the edited photos after a session?', a: 'Delivery time depends on the type of session.' },
    ],
  ];
}