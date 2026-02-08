import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, of, map } from 'rxjs';

export interface League {
  idLeague: string;
  strLeague: string;
  strSport: Sport;
  strLeagueAlternate: string;
  strImageUrl?: string;
}
export interface Season {
  strSeason: string;
  strBadge: string;
}

export type Sport = 'Baseball' | 'Basketball' | 'Football' | 'Motorsport' | 'Soccer' | 'Tennis';

@Injectable({ providedIn: 'root' })
export class ApiService {
  readonly baseUrl = 'https://www.thesportsdb.com/api/v1/json/3';

  private http = inject(HttpClient);
  private badgeCache = new Map<string, Season>(); // Caches ID -> Image URL

  // Signals for state
  leagues = signal<League[]>([]);
  loading = signal(false);

  fetchLeagues() {
    this.loading.set(true);
    this.http.get<{ leagues: League[] }>(`${this.baseUrl}/all_leagues.php`).subscribe((data) => {
      this.leagues.set(data.leagues);
      this.loading.set(false);
    });
  }

  // fetchSports() {
  //   this.loading.set(true);
  //   this.http.get<{ leagues: Sport[] }>(`${this.baseUrl}/all_sports.php`).subscribe((data) => {
  //     this.sports.set(data.sports);
  //     this.sports.set(false);
  //   });
  // }

  getLeagueImage(id: string): Observable<Season> {
    if (this.badgeCache.has(id)) {
      return of(this.badgeCache.get(id) as Season); // Explicit cast helps
    }
    // Ensure the map operator extracts the string correctly
    return this.http
      .get<{ seasons: Season[] }>(`${this.baseUrl}/search_all_seasons.php?badge=1&id=${id}`)
      .pipe(
        map((res) => res.seasons[0]),
        tap((season) => this.badgeCache.set(id, season)),
      );
  }
}
