import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { of } from 'rxjs';
import { ApiService } from '../../shared/services/api.service';
import { HomeComponent } from './home.component';
import { signal } from '@angular/core';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;
  let mockApiService: any;

  const mockLeagues = [
    { idLeague: '1', strLeague: 'League1', strSport: 'Soccer' },
    { idLeague: '2', strLeague: 'League2', strSport: 'Basketball' },
    { idLeague: '3', strLeague: 'League3', strSport: 'Motorsport' },
  ];

  beforeEach(async () => {
    mockApiService = {
      leagues: signal(mockLeagues),
      fetchLeagues: vi.fn(),
      getLeagueImage: vi.fn().mockReturnValue(of({ strBadge: 'badge.jpg', strSeason: '2023' })),
    };

    await TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: [{ provide: ApiService, useValue: mockApiService }],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should fetch leagues onInit', () => {
    expect(mockApiService.fetchLeagues).toHaveBeenCalled();
  });

  it('should filter leagues by query', () => {
    component.searchQuery.set('League2');
    fixture.detectChanges();
    const filtered = component.filteredLeagues();
    expect(filtered.length).toBe(1);
    expect(filtered[0].strLeague).toBe('League2');
  });

  it('should filter leagues by sport', () => {
    component.sportFilter.set('Basketball');
    fixture.detectChanges();
    const filtered = component.filteredLeagues();
    expect(filtered.length).toBe(1);
    expect(filtered[0].strLeague).toBe('League2');
  });

  it('should fetch badge image', () => {
    const league = mockLeagues[0];
    component.openPreview(league as any);
    expect(mockApiService.getLeagueImage).toHaveBeenCalledWith(league.idLeague);
  });
});
