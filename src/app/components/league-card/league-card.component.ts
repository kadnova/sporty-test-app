import { Component, input, output } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { League } from '../../shared/services/api.service';

@Component({
  selector: 'app-league-card',
  standalone: true,
  imports: [MatCardModule],
  template: `
    <mat-card
      class="cursor-pointer hover:shadow-lg transition-shadow p-4 h-full"
      (click)="selected.emit()"
    >
      <mat-card-header>
        <mat-card-title>{{ league().strLeague }}</mat-card-title>
        <mat-card-subtitle>{{ league().strLeagueAlternate }}</mat-card-subtitle>
      </mat-card-header>
      <mat-card-footer align="end" class="p-4">
        <p class="italic text-gray-600 text-sm">{{ league().strSport }}</p>
      </mat-card-footer>
    </mat-card>
  `,
})
export class LeagueCardComponent {
  league = input.required<League>();
  selected = output<void>();
}
