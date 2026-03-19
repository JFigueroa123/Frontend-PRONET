import { Component, inject, OnInit } from '@angular/core';
import { ConsultaService } from './Services/consulta.service';
import { FormBuilder, ReactiveFormsModule, UntypedFormGroup, Validators } from '@angular/forms';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatListModule} from '@angular/material/list';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import Swal from 'sweetalert2'
import { MatDialog } from '@angular/material/dialog';
import { DialogConsultaComponent } from './dialog-consulta.component';
import { ConsutaResponseI } from './Models/Consulta.interface';


@Component({
  selector: 'app-consulta',
  standalone: true,
  imports: [ 
      ReactiveFormsModule,
      MatButtonModule,
      MatIconModule,
      MatListModule,
      MatFormFieldModule,
      MatInputModule,
      MatProgressSpinnerModule      
    ],
  templateUrl: './consulta.component.html',
  styleUrl: './consulta.component.scss'
})
export class ConsultaComponent implements OnInit{

  form!: UntypedFormGroup;
  readonly dialog = inject(MatDialog);

  constructor(private service: ConsultaService, private fb: FormBuilder){}


  ngOnInit(): void {
    this.configurarForm();
  }

  configurarForm(){
    this.form = this.fb.group(
      {
        strIdentificador01:   [null, Validators.required],
        strIdentificador02:   [null, Validators.required],
        strIdentificador03:   [null, Validators.required],
        double_dblCashAmount: [null, Validators.required],
        strCurrency:          [null, Validators.required]
    });
  }

  consultar(){
    if(!this.form.valid){
      return;
    }
    this.service.consultar(this.form.value).subscribe(res =>{
      console.log(res);
      this.openDialog(res);
    }, err => {
      Swal.fire({
        title: "Error al consultar",
        text: "Ha ocurrido un errro al consultar la información",
        icon: "error"
      });
    })
  }

   openDialog(data: ConsutaResponseI) {
    const dialogRef = this.dialog.open(DialogConsultaComponent, {data});

    dialogRef.afterClosed().subscribe(result => {
      console.log(`Dialog result: ${result}`);
    });
  }

}
