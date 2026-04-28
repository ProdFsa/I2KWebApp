import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ShipmentService {

  // ✅ KEEP DATA HERE (not inside method)
  private shipments: any[] = [
    {
      id: 1,
      hawb: 'HAWB001',
      mawb: 'MAWB001',
      ataDate: '2026-04-25',
      etaDate: '2026-04-26',
      ediHawbPiece: 10,
      ediHawbGW: 120.5,
      shipper: 'ABC Logistics',
      consignee: 'XYZ Imports',
      csr: 'John',
      ediStatus: 'Completed',
      noticeDate: '2026-04-27',
      origin: 'New York',
      destination: 'Hyderabad',
      flightNumber: 'AI202'
    },
    {
      id: 2,
      hawb: 'HAWB002',
      mawb: 'MAWB002',
      ataDate: '2026-04-20',
      etaDate: '2026-04-22',
      ediHawbPiece: 5,
      ediHawbGW: 75.0,
      shipper: 'Global Corp',
      consignee: 'Tech Solutions',
      csr: 'David',
      ediStatus: 'Pending',
      noticeDate: '2026-04-23',
      origin: 'London',
      destination: 'Mumbai',
      flightNumber: 'BA134'
    }
  ];

  getDropdownData() {
    return of({
      csrList: ['John', 'David', 'Smith'],
      ediStatusList: ['Pending', 'Completed', 'Failed'],
      carrierList: ['UPS', 'DHL', 'FedEx'],
      vipAccounts: ['VIP001', 'VIP002']
    });
  }

  // ✅ SEARCH FROM STATE
  searchShipments(payload: any) {
    const filtered = this.shipments.filter(item => {
      return (!payload.hawb || item.hawb.includes(payload.hawb)) &&
        (!payload.mawb || item.mawb.includes(payload.mawb)) &&
        (!payload.consigneeName || item.consignee.toLowerCase().includes(payload.consigneeName.toLowerCase()));
    });

    return of(filtered);
  }

  // ✅ DELETE FROM SAME STATE
  deleteShipment(id: number) {
    this.shipments = this.shipments.filter((s: any) => s.id !== id);
    return of(true);
  }

  private baseUrl = 'https://localhost:5001/api/shipment'; // ASP.NET API URL

  constructor(private http: HttpClient) { }

  uploadFile(file: File, type: string) {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', type);

    return this.http.post(`${this.baseUrl}/upload`, formData);
  }

}