import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { ProfilesService, Profile } from './profiles.service';

@Component({
  selector: 'app-profiles',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './profiles.component.html',
  styleUrls: ['./profiles.component.css']
})
export class ProfilesComponent implements OnInit {
  profiles: Profile[] = [];
  loading = true;
  error = '';

  constructor(private profilesService: ProfilesService) {}

  ngOnInit(): void {
    this.profilesService.getProfiles().subscribe({
      next: (data) => {
        this.profiles = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load profiles. Make sure the backend is running on port 3002.';
        this.loading = false;
        console.error(err);
      }
    });
  }

  getInitials(name: string): string {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  }
}