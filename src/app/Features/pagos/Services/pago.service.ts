import { HttpClient } from '@angular/common/http'
import { Injectable } from '@angular/core'
import { map, Observable } from 'rxjs'
import { environment } from '../../../Environments/enviroments'
import { PagoRequestI, PagoResponseI } from '../Models/Pago.interface';

@Injectable({
  providedIn: 'root'
})
export class PagoService {

  private urlBase = environment.apiUrl;

  constructor(private http: HttpClient) {}
  
  pago(pago: PagoRequestI){
    return this.http.post(this.urlBase + '/api/pago', pago).pipe(
    map((response:any)=> response as PagoResponseI));
  }

}