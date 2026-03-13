import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../../../environments/environment';

export interface CreateDeclarationRequest {
  month: number;
  year: number;
}

@Injectable({ providedIn: 'root' })
export class DeclarationService {
  private readonly apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  createDeclaration(payload: CreateDeclarationRequest, companyId = 1): Observable<any> {
    return this.http.post(
      `${this.apiUrl}/api/companies/${companyId}/declarations`,
      payload
    );
  }
}
