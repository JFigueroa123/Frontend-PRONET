import { Component, OnInit, viewChild } from '@angular/core';
import {MatSidenavModule} from '@angular/material/sidenav';
import {MatIconModule} from '@angular/material/icon';
import {MatDividerModule} from '@angular/material/divider';
import {MatTooltipModule} from '@angular/material/tooltip';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import {MatAccordion, MatExpansionModule} from '@angular/material/expansion';
import { CommonModule } from '@angular/common';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { HeaderComponent } from "../shared/header/header.component";

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonToggleModule,
    MatSidenavModule,
    MatIconModule,
    MatDividerModule,
    MatTooltipModule,
    MatProgressSpinnerModule,
    MatExpansionModule,
    RouterLink,
    RouterLinkActive,
    RouterOutlet,
    HeaderComponent
],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss'
})
export class LayoutComponent{

  showFiller = false;
  accordion = viewChild.required(MatAccordion);

  OpcionesMenu: any[]=[
    {nombre: "Mi Cuenta", icono:'home' ,url: '', child:[
        {nombre: 'Consulta', icono:'search', url:'consulta'},
        {nombre: 'Pago', icono:'attach_money', url:'pagos'},
      ]
    },
    // {nombre: "module 2", icono:'home' ,url: 'opcion2', child:[{nombre: 'opt1', icono:'person', url:'subopcion2'}]}, 
    // {nombre: "module 3", icono:'home' ,url: 'opcion3', child:[{nombre: 'opt1', icono:'person', url:'subopcion3'}]},
  ];
 

}
