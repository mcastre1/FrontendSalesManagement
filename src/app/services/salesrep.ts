import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { inject } from '@angular/core';
import { Observable } from 'rxjs';
import { SalesRep } from '../models/salesre';

@Injectable({
  providedIn: 'root',
})
export class Salesrep {
  private apiUrl = 'https://controllerbasedsalesapi-production.up.railway.app/api/salesreps';
  private http = inject(HttpClient);

  getSalesReps(): Observable<SalesRep[]> {
    return this.http.get<SalesRep[]>(this.apiUrl);
  }

  getSalesRep(id:number): Observable<SalesRep>{
    return this.http.get<SalesRep>(`${this.apiUrl}/${id}`);
  }

  updateSalesRep(salesRep:SalesRep): Observable<void>{
    return this.http.put<void>(`${this.apiUrl}/${salesRep.id}`, salesRep);
  }

  postSalesRep(salesRep:SalesRep): Observable<void>{
    return this.http.post<void>(`${this.apiUrl}`, salesRep);
  }

  deleteSalesRep(id:number): Observable<void>{
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
