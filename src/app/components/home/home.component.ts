import { Component, computed, signal, inject, OnInit } from '@angular/core';
import { ApiService, League } from '../../shared/services/api.service';
import { MatDialog } from '@angular/material/dialog';
import { SimpleDialogComponent } from '../simple-dialog/simple-dialog.component';
import { LeagueSearchComponent } from '../league-search/league-search.component';
import { LeagueCardComponent } from '../league-card/league-card.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [LeagueSearchComponent, LeagueCardComponent],
  template: `
    <div class="min-h-screen bg-gray-100 p-6 flex justify-center">
      <div class="container max-w-7xl mx-auto">
        <header class="p-6 mx-auto primary-bg rounded-lg p-14 mb-8">
          <h1 class="text-center font-bold text-white text-4xl">
            Home Assignment - Sports Leagues
          </h1>
          <p class="mx-auto font-normal text-white text-sm my-6 max-w-lg">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua.
          </p>

          <app-league-search
            [sports]="sports"
            (queryChange)="searchQuery.set($event)"
            (sportChange)="sportFilter.set($event)"
          >
          </app-league-search>
        </header>
        @if (filteredLeagues() && filteredLeagues().length > 0) {
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            @for (league of filteredLeagues(); track league.idLeague) {
              <app-league-card [league]="league" (selected)="openPreview(league)">
              </app-league-card>
            }
          </div>
        } @else {
          <p class="text-center p-12">No sport leagues found with selected parameters.</p>
        }
      </div>
    </div>
  `,
})
export class HomeComponent implements OnInit {
  private apiService = inject(ApiService);
  readonly dialog = inject(MatDialog);

  searchQuery = signal('');
  sportFilter = signal('');

  // filtering leagues based on search input and dropdown
  filteredLeagues = computed(() => {
    return this.apiService.leagues().filter((league) => {
      const matchesName = league.strLeague.toLowerCase().includes(this.searchQuery().toLowerCase());
      const matchesSport = !this.sportFilter() || league.strSport === this.sportFilter();
      return matchesName && matchesSport;
    });
  });

  // there is an option to extract unique sports for the dropdown but we only have Soccer in the response and [Soccer, Motorsport] in all_sports api
  // sports = computed(() => [...new Set(this.apiService.leagues().map((league) => league.strSport))]);
  sports: string[] = ['Baseball', 'Basketball', 'Football', 'Motorsport', 'Soccer', 'Tennis'];

  ngOnInit() {
    this.apiService.fetchLeagues();
  }

  openPreview(league: League) {
    const dialogRef = this.dialog.open(SimpleDialogComponent, {
      data: {
        title: `${league.strLeague} Badge`,
      },
    });
    dialogRef.componentInstance.toggleLoading(true);

    this.apiService.getLeagueImage(league.idLeague).subscribe((season) => {
      const { strBadge: image, strSeason: alt } = season;

      dialogRef.componentInstance.updateImage({ image, alt });
      dialogRef.componentInstance.toggleLoading(false);
    });
  }
}
