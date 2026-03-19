import { HttpClient } from '@angular/common/http'
import { Injectable, signal } from '@angular/core'
import { map, Observable, tap } from 'rxjs'
import { environment } from '../../../Environments/enviroments'
import { tokenReponseI } from '../models/tokenReponse.interface';
import { authI } from '../models/auth.interface';


@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private urlBase = environment.apiUrl;
  private token = signal<string | null>(localStorage.getItem('token'));

  constructor(private http: HttpClient) {}

  login(login: authI): Observable<tokenReponseI> {
    return this.http.post(this.urlBase + '/api/login', login).pipe(
      map((response: any) => response as tokenReponseI),
      tap((response) => {
        this.setToken(response.token); // ✅ guarda el token al hacer login
      })
    );
  }

  setToken(token: string): void {
    this.token.set(token);
    localStorage.setItem('token', token); // ✅ persiste en localStorage
  }

  getToken(): string | null {
    return this.token();
  }

  logout(): void {
    this.token.set(null);
    localStorage.removeItem('token'); // ✅ limpia al cerrar sesión
  }
}