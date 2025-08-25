import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
// Update the import path to match the actual location of your environment file
import { environment } from "../../../environments/environment";
import { Observable } from "rxjs";
// Update the import path to match the actual location of your Person model
import { Person } from "../models/person";

@Injectable({ providedIn: "root" })
export class PeopleService {
  private base = `${environment.apiBase}/person`;

  constructor(private http: HttpClient) {}

  list(): Observable<Person[]> {
    return this.http.get<Person[]>(this.base);
  }

  get(id: number | string): Observable<Person> {
    return this.http.get<Person>(`${this.base}/${id}`);
  }

  create(p: Person): Observable<Person> {
    return this.http.post<Person>(this.base, p);
  }

  update(id: number | string, p: Person): Observable<Person> {
    return this.http.put<Person>(`${this.base}/${id}`, p);
  }

  delete(id: number | string): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
