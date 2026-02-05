import { TestBed } from '@angular/core/testing';

import { GetCurrentWeatherInfra } from './get-current-weather.infra';

describe('GetCurrentWeatherInfra', () => {
  let service: GetCurrentWeatherInfra;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GetCurrentWeatherInfra);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
