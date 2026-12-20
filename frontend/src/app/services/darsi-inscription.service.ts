import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { ApiPaths } from '../shared/api-paths';
import {
  DarsiClasseOption,
  DarsiInscriptionContext,
  DarsiInscriptionPayload,
} from '../models/darsi-inscription.model';

@Injectable({ providedIn: 'root' })
export class DarsiInscriptionService {
  private baseUrl = ApiPaths.darsiInscription;

  constructor(private http: HttpClient) {}

  getMyContext(): Observable<DarsiInscriptionContext> {
    return this.http.get<DarsiInscriptionContext>(`${this.baseUrl}/me`);
  }

  getOptions(): Observable<DarsiClasseOption[]> {
    return this.http.get<DarsiClasseOption[]>(`${this.baseUrl}/options`);
  }

  submit(payload: DarsiInscriptionPayload): Observable<{ id: number; mode: string; status: string }> {
    return this.http
      .post<{ data: { id: number; mode: string; status: string } }>(this.baseUrl, payload)
      .pipe(map((res: any) => res?.data ?? res));
  }
}
