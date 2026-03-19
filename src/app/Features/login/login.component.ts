import { Component, OnInit } from '@angular/core';
import {MatButtonToggleModule} from '@angular/material/button-toggle';
import {MatSidenavModule} from '@angular/material/sidenav';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatDividerModule} from '@angular/material/divider';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatMenuModule} from '@angular/material/menu';
import {MatTooltipModule} from '@angular/material/tooltip';
import {MatListModule} from '@angular/material/list';
import {MatCardModule} from '@angular/material/card';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import {MatExpansionModule} from '@angular/material/expansion';
import {MatSelectModule} from '@angular/material/select';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatCheckboxModule} from '@angular/material/checkbox';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, UntypedFormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from './services/auth.service';
import { tokenReponseI } from './models/tokenReponse.interface';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    CommonModule,
    MatButtonToggleModule,
    MatSidenavModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    MatToolbarModule,
    MatMenuModule,
    MatTooltipModule,
    MatListModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressSpinnerModule,
    MatExpansionModule,
    MatSelectModule,
    MatDatepickerModule,
    MatCheckboxModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})

export class LoginComponent implements OnInit{

  form!: UntypedFormGroup;
  hidePass = true; 
  showSpinner: boolean = false;

  constructor(private fb: FormBuilder, private router: Router, private authService: AuthService){  }


  ngOnInit(): void {
   this.cargarComponent();
  }


  configurarForm(){
    this.form = this.fb.group({
      username : [{value: null, disabled: false}, Validators.required],
      password: [{value: null, disabled: false}, Validators.required]
    })

    this.showSpinner = false;
  }


  cargarComponent(){
    this.configurarForm();
  }


  login(){
    this.authService.login(this.form.value).subscribe((res: tokenReponseI) => {
      this.saveSesion(res)
    }, err=>{
      console.log(err)
    })
  }
  
  saveSesion(token: tokenReponseI){
    sessionStorage.setItem("token", JSON.stringify(token.token))
    this.router.navigate(['/app']);        
  }

}
