import { Component, OnInit } from '@angular/core';
import { Chart, registerables } from 'chart.js';
import { TotalService } from '../../../../shared/service/totales.service';
import { CommonModule } from '@angular/common';

// Registrar todos los componentes necesarios de Chart.js
Chart.register(...registerables);

@Component({
  standalone: true,
  imports: [CommonModule],
  selector: 'app-dashboard-main',
  template: `
    <div style="width: 500px;">
      <canvas id="chart"></canvas>
    </div>
  `,
  styleUrls: ['./dashboard-main.component.scss']
})
export default class DashboardMainComponent implements OnInit {
  chart: any;

  constructor(private totalesService: TotalService) {}

  ngOnInit(): void {
    this.totalesService.getTotalPlanSesionTal().subscribe(total_tal => {
      this.totalesService.getTotalPlanSesionTec().subscribe(total_tec => {
        const data = {
          labels: ['Plan Sesion TAL', 'Plan Sesion TEC'],
          datasets: [{
            label: 'Planes de Sesion',
            data: [total_tal[0].total_records, total_tec[0].total_records],
            backgroundColor: [
              'rgb(255, 99, 132)',
              'rgb(54, 162, 235)',
            ]
          }]
        };

        this.chart = new Chart('chart', {
          type: 'bar',
          data: data,
          options: {
            responsive: true,
            scales: {
              y: {
                beginAtZero: true
              }
            }
          }
        });
      });
    });
  }
}