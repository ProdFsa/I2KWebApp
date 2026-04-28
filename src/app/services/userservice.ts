import { Injectable } from '@angular/core';
import { User } from '../models/user';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Userservice {

  constructor(private http: HttpClient) { }

  getUsers(): User[] {
    return [
      {
        id: 1,
        fullName: 'acham',
        employeeId: 'p0191375',
        group: 'Ops',
        team: 'Import',
        email: 'acham@gmail.com',
        createDate: '01/19/2023',
        phone: '9876543210',
      },
      {
        id: 2,
        fullName: 'acham naidu',
        employeeId: '00098765',
        group: 'Ops',
        team: 'Export',
        email: 'naidu@gmail.com',
        createDate: '01/19/2023',
        phone: '9876543210',
      },
      {
        id: 3,
        fullName: 'achamnaidu',
        employeeId: '57555',
        group: 'Finance',
        team: 'Audit',
        email: 'naidu@gmail.com',
        createDate: '01/19/2023',
        phone: '9876543210',
      },
      {
        id: 4,
        fullName: 'Amy Zhang',
        employeeId: '0000003694',
        group: 'Admin',
        team: 'HR',
        email: 'amyzhang@ups.com',
        createDate: '12/28/2018',
        phone: '86-21-38553119',
      },
      {
        id: 5,
        fullName: 'asyash',
        employeeId: '1223454576787',
        group: 'IT',
        team: 'Support',
        email: 'adigoupvhgh@jbh.com',
        createDate: '01/20/2023',
        phone: '67867567889324',
      },
    ];
  }

  private baseUrl = 'https://localhost:8080/api/users';


  createUser(data: any): Observable<any> {
    return this.http.post(this.baseUrl, data);
  }

  getAllUsers(): Observable<any[]> {
    return this.http.get<any[]>(this.baseUrl);
  }

  deleteUser(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}