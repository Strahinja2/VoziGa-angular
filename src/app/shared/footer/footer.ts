import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="footer">
      <div class="container">
        <p>© 2025 VoziGa.rs. Sva prava zadržana.</p>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background-color: #f5f5f5;
      color: #555;
      padding: 15px 20px;
      font-family: Arial, sans-serif;
      text-align: center;
      margin-top: 40px;
      border-top: 1px solid #ddd;
    }
    .container {
      max-width: 1200px;
      margin: 0 auto;
    }
  `]
})
export class FooterComponent {}
