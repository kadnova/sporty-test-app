import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { ApiService } from './api.service';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';

describe('ApiService', () => {
  let service: ApiService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ApiService, provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ApiService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch leagues', () => {
    const mockResponse = {
      leagues: [
        { idLeague: '1', strLeague: 'League1', strSport: 'Soccer' },
        { idLeague: '2', strLeague: 'League2', strSport: 'Basketball' },
        { idLeague: '3', strLeague: 'League3', strSport: 'Motorsport' },
      ],
    };

    service.fetchLeagues();

    const req = httpMock.expectOne((req) => req.url.includes('all_leagues.php'));
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);

    expect(service.leagues().length).toBe(3);
    expect(service.leagues()[0].strLeague).toBe('League1');
  });
});
