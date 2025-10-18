import { Component, Input, OnInit } from '@angular/core';
import {MatMenuModule} from '@angular/material/menu';
import {MatCardModule} from '@angular/material/card';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
  standalone: true,
  imports: [MatMenuModule, MatCardModule, CommonModule, MatIconModule],
  selector: 'app-card',
  template: `
<!--card.component.html-->
<mat-card class="dashboard-card">
   <mat-card-header>
       <mat-card-title>
           {{title}}
           <button mat-icon-button class="more-button" [matMenuTriggerFor]="menu" aria-label="Toggle menu">
               <mat-icon>more_vert</mat-icon>
           </button>
           <mat-menu #menu="matMenu" xPosition="before">
               <button mat-menu-item>Expand</button>
               <button mat-menu-item>Remove</button>
           </mat-menu>
       </mat-card-title>
   </mat-card-header>
   <mat-card-content class="dashboard-card-content">
       <ng-content></ng-content>
   </mat-card-content>
</mat-card>


  `,

  styleUrl: './card.component.scss'
})
export class NameComponent implements OnInit {
  constructor() { }

  ngOnInit(): void { }

  @Input() title!: string;

}
