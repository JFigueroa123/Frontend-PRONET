import { ChangeDetectionStrategy, Component, Inject, OnInit } from "@angular/core";
import { MatButtonModule } from "@angular/material/button";
import {MAT_DIALOG_DATA, MatDialogModule} from '@angular/material/dialog';
import { ConsutaResponseI } from "./Models/Consulta.interface";

@Component({
  selector: 'dialog-consulta',
  templateUrl: 'dialog-consulta.component.html',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DialogConsultaComponent implements OnInit {

  constructor(@Inject(MAT_DIALOG_DATA) public data: ConsutaResponseI){}
  
  ngOnInit(): void {
  }
}