import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
    <section id="home" class="hero">
      <p class="eyebrow">ANGULAR FUNDAMENTALS</p>
      <h1>Welcome to Student App!</h1>
      <p class="intro">
        This is a simple Angular application built with reusable components.
      </p>
    </section>

    <section id="about" class="about">
      <h2>What is Angular?</h2>
      <p>
        Angular is a TypeScript-based web framework used to build dynamic,
        maintainable web applications. It helps developers organize an
        application into reusable components.
      </p>
      <div class="feature-list">
        <article>
          <h3>Components</h3>
          <p>Build the user interface using independent, reusable pieces.</p>
        </article>
        <article>
          <h3>TypeScript</h3>
          <p>Write structured code with types and modern language features.</p>
        </article>
        <article>
          <h3>Templates</h3>
          <p>Connect application data to the page users see.</p>
        </article>
      </div>
    </section>
  `,
  styles: [`
    :host { display: block; }
    .hero {
      text-align: center;
      padding: 76px 20px 62px;
      background: linear-gradient(135deg, #e4efff, #f7faff);
    }
    .eyebrow { color: #2463a6; font-weight: 700; letter-spacing: 2px; }
    h1 { margin: 12px 0; color: #183b66; font-size: clamp(2rem, 5vw, 3.2rem); }
    .intro { color: #52647a; font-size: 1.1rem; }
    .about { max-width: 1000px; margin: 0 auto; padding: 42px 22px 60px; }
    .about h2 { color: #183b66; text-align: center; }
    .about > p { max-width: 760px; margin: 0 auto; text-align: center; line-height: 1.7; }
    .feature-list { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; margin-top: 30px; }
    article { padding: 22px; background: white; border-radius: 12px; box-shadow: 0 5px 18px #183b6612; }
    article h3 { margin-top: 0; color: #2463a6; }
    article p { line-height: 1.5; color: #52647a; }
    @media (max-width: 700px) { .feature-list { grid-template-columns: 1fr; } }
  `]
})
export class HomeComponent {}