import { Component } from '@angular/core';
import { PagoService } from './Services/pago.service';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatListModule} from '@angular/material/list';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import { FormBuilder, ReactiveFormsModule, UntypedFormGroup, Validators } from '@angular/forms';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-pagos',
  standalone: true,
  imports: [ 
        ReactiveFormsModule,
        MatButtonModule,
        MatIconModule,
        MatListModule,
        MatFormFieldModule,
        MatInputModule,
        MatProgressSpinnerModule ],
  templateUrl: './pagos.component.html',
  styleUrl: './pagos.component.scss'
})
export class PagosComponent {
  form!: UntypedFormGroup;

  constructor(private service: PagoService, private fb :FormBuilder){}

  ngOnInit(): void {
    this.configurarForm();
  }

  configurarForm(){
    this.form = this.fb.group(
      {
        strPin:   [null, Validators.required],
        strIdentificador01: [null, Validators.required],
        strIdentificador02: [null, Validators.required],
        strIdentificador03: [null, Validators.required],
        dblCashAmount:      [null, Validators.required]
    });
  }


  grabarPago(){
    this.service.pago(this.form.value).subscribe(res =>{
      Swal.fire({
        title: "Pago Realizado Correctamente",
        icon: "success",
        draggable: true,
        html: `
          <div>
            <b>Número de transacción: </b> <span style="color: green;">${res.strAutorizationCode}</span><br/>
            <b>Monto Retirado: </b> <span style="color: green;">${res.dblCashAmount}</span><br/>
            <b>Comisión por retiro: </b> <span style="color: green;">${res.dblCommissionFee}</span><br/>
            <b>Nombre: </b> <span style="color: green;">${res.strName}</span><br/>
          </div>
        `
      });
    }, err => {
        Swal.fire({
          title: "Error al realizar pago",
          text: "Ha ocurrido un errro al realizar el pago",
          icon: "error"
        });
    })

  }

}
