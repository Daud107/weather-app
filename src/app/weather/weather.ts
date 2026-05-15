
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { WeatherService } from '../services/weather';

@Component({
  selector: 'app-weather',
  standalone: true,

  imports: [
    CommonModule,
    FormsModule
  ],

  templateUrl: './weather.html',
  styleUrls: ['./weather.css']
})
export class WeatherComponent {

  city: string = '';
  weatherData: any = null;
  errorMessage: string = '';

  constructor(private weatherService: WeatherService) {}

  searchWeather() {

    if (!this.city.trim()) {

      this.errorMessage = 'Please enter a city name';
      this.weatherData = null;

      return;
    }

    this.weatherService.getWeather(this.city).subscribe({

      next: (data) => {

        this.weatherData = data;
        this.errorMessage = '';

      },

      error: () => {

        this.errorMessage = 'City not found';
        this.weatherData = null;

      }

    });

  }

}
