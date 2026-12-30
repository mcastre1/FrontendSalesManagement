import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Inject } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Salesrep {
  private apiUrl = 'https://controllerbasedsalesapi-production.up.railway.app/api/salesreps';
  private http = Inject(HttpClient);

  getSalesReps(): Observable<SalesRep[]> {
    return this.http.get<Product[]>(this.apiUrl)
  }
}
