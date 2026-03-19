import { HttpClient } from '@angular/common/http'
import { Injectable } from '@angular/core'
import { map, Observable } from 'rxjs'
import { environment } from '../../../Environments/enviroments'
import { ConsutaRequestI, ConsutaResponseI } from '../Models/Consulta.interface';

@Injectable({
  providedIn: 'root'
})
export class ConsultaService {

  private urlBase = environment.apiUrl;

  constructor(private http: HttpClient) {}
  
  consultar(consulta: ConsutaRequestI){
    return this.http.post(this.urlBase + '/api/consulta', consulta).pipe(
    map((response:any)=> response as ConsutaResponseI));
  }

}