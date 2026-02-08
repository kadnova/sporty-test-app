import { Component, input, output } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-league-search',
  standalone: true,
  imports: [MatFormFieldModule, MatInputModule, MatSelectModule],
  template: `
    <div class="flex flex-col md:flex-row items-center bg-white rounded-xl p-2 gap-2 shadow-inner">
      <mat-form-field appearance="outline" class="w-full md:flex-grow" subscriptSizing="dynamic">
        <mat-label>Search Sport Leagues</mat-label>
        <input
          matInput
          (input)="queryChange.emit($any($event.target).value)"
          placeholder="Enter name..."
        />
      </mat-form-field>

      <mat-form-field appearance="outline" class="w-full md:w-50" subscriptSizing="dynamic">
        <mat-select (selectionChange)="sportChange.emit($event.value)" value="">
          <mat-option value="">All Sports</mat-option>
          @for (sport of sports(); track sport) {
            <mat-option [value]="sport">{{ sport }}</mat-option>
          }
        </mat-select>
      </mat-form-field>
    </div>
  `,
})
export class LeagueSearchComponent {
  sports = input<string[]>([]);
  queryChange = output<string>();
  sportChange = output<string>();
}
