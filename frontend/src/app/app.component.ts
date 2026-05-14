import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { ProfilesComponent } from './profiles/profiles.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HttpClientModule, ProfilesComponent],
  template: `
    <div class="app-container">
      <header>
        <h1>👥 Team Directory</h1>
        <p>Project 3 — User Profiles List</p>
      </header>
      <main>
        <app-profiles></app-profiles>
      </main>
    </div>
  `,
  styles: [`
    .app-container { font-family: 'Segoe UI', sans-serif; max-width: 900px; margin: 0 auto; padding: 20px; }
    header { background: linear-gradient(135deg, #6a1b9a, #311b92); color: white; padding: 20px 24px; border-radius: 10px; margin-bottom: 28px; }
    header h1 { margin: 0 0 4px 0; font-size: 26px; }
    header p { margin: 0; opacity: 0.8; font-size: 14px; }
  `]
})
export class AppComponent {}