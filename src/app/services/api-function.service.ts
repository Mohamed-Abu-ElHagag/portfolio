import { HttpClient } from '@angular/common/http';
import { Inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ApiFunctionService<type> {
  constructor(
    @Inject(String) public baseURL: string,
    public http: HttpClient,
  ) {}
  get(): Observable<type> {
    return this.http.get<type>(this.baseURL);
  }
  getItemById(id: any): Observable<type> {
    return this.http.get<type>(`${this.baseURL}/${id}`);
  }
  create(model: type): Observable<type> {
    return this.http.post<type>(this.baseURL, model);
  }
  deleteItem(id: any): Observable<type> {
    return this.http.delete<type>(`${this.baseURL}/${id}`);
  }
  // updateItem(id: any, model: type): Observable<type> {
  //   return this.http.put<type>(`${this.baseURL}/${id}`, model);
  // }
}
