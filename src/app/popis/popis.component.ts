import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import Chart from 'chart.js/auto';

@Component({
  selector: 'app-popis',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './popis.component.html',
  styleUrl: './popis.component.css'
})
export class PopisComponent implements OnInit {
  korisnikIme: string = 'Student';
  prikaz: string = 'welcome';
  
  satiSpavanja: number = 7;
  satiUcenja: number = 5;
  voda: number = 6;
  statusnaPoruka: string = '';

  constructor() {}

  ngOnInit() {
    const data = localStorage.getItem('userAccount');
    if (data) {
      this.korisnikIme = JSON.parse(data).ime;
    }
    this.osvjeziAnalizu();
  }

  navigacija(sekcija: string) {
    this.prikaz = sekcija;
    if (sekcija === 'trackers') {
      setTimeout(() => this.renderujSveGrafikone(), 50);
    }
  }

  osvjeziAnalizu() {
    if (this.satiSpavanja < 6 && this.satiUcenja > 4) {
      this.statusnaPoruka = "Analiza: Visok zamor detektovan. Prioritet staviti na odmor prije nastavka učenja.";
    } else if (this.voda < 5) {
      this.statusnaPoruka = "Status: Hidratacija ispod optimuma. Može doći do pada koncentracije.";
    } else if (this.satiSpavanja >= 8) {
      this.statusnaPoruka = "Analiza: Odmor je u zelenoj zoni. Kognitivni kapaciteti su na visokom nivou.";
    } else {
      this.statusnaPoruka = "Status: Svi praćeni parametri su u stabilnim granicama.";
    }
  }

  renderujSveGrafikone() {
    new Chart("sleepChart", {
      type: 'bar',
      data: {
        labels: ['Pon', 'Uto', 'Sri', 'Čet', 'Pet', 'Sub', 'Ned'],
        datasets: [{ label: 'Sati sna', data: [7, 6, 8, 5, 7, 9, 8], backgroundColor: '#1a00ff' }]
      }
    });

    new Chart("studyChart", {
      type: 'line',
      data: {
        labels: ['W1', 'W2', 'W3', 'W4'],
        datasets: [{ label: 'Učenje (h)', data: [15, 22, 18, 25], borderColor: '#1a00ff', tension: 0.3 }]
      }
    });

    new Chart("waterChart", {
      type: 'doughnut',
      data: {
        labels: ['Popijeno', 'Cilj'],
        datasets: [{ data: [this.voda, 10 - this.voda], backgroundColor: ['#1a00ff', '#f1f1f1'] }]
      }
    });

    new Chart("calendarChart", {
      type: 'radar',
      data: {
        labels: ['Ispiti', 'Zadaće', 'Projekti', 'Kvizovi', 'Lab'],
        datasets: [{ 
          label: 'Planirani rokovi', 
          data: [85, 40, 95, 30, 60], 
          borderColor: '#ff6384', 
          backgroundColor: 'rgba(255, 99, 132, 0.2)' 
        }]
      }
    });

    new Chart("habitChart", {
      type: 'polarArea',
      data: {
        labels: ['Trening', 'Čitanje', 'Ishrana', 'Kodiranje'],
        datasets: [{ 
          data: [5, 7, 4, 6], 
          backgroundColor: ['#28a745', '#36a2eb', '#ffce56', '#9966ff'] 
        }]
      }
    });

    new Chart("courseChart", {
      type: 'pie',
      data: {
        labels: ['Završeno', 'U tijeku', 'Preostalo'],
        datasets: [{ data: [3, 2, 4], backgroundColor: ['#28a745', '#ffc107', '#dee2e6'] }]
      }
    });
  }
}