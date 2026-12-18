import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class DataService {
  private reviews = [
    { name: 'Emily Johnson', text: "Damien's photography doesn't just capture moments; it captures emotions. His work is simply mesmerizing." },
    { name: 'John Smith', text: 'Damien has an incredible talent for making every event feel effortless, and the results speak for themselves.' },
    { name: 'Samantha Davis', text: "I was blown away by Damien's ability to capture the essence of our wedding day. His photographs are our cherished memories." },
  ];

  getReviews() {
    return this.reviews;
  }
}