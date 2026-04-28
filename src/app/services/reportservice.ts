import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Reportservice {
  getReports() {
    return [
      { id: 1, name: 'Airlines and Terminal Monthly Volume' },
      { id: 2, name: 'Delayed Shipment Checking Report' },
      { id: 3, name: "CSR's Monthly Workload Report" },
      { id: 4, name: 'Air Import Tonnage Report' },
      { id: 5, name: 'PVG Inbound Overview Report' },
      { id: 6, name: 'PVG Import Inventory Report' },
      { id: 7, name: 'Delivery and Cargo-out Report' },
      { id: 8, name: 'Cargo-in Report' },
      { id: 9, name: 'Overdue Goods List Report' },
      { id: 10, name: 'Import Manifest Status Report' },
      { id: 11, name: 'EDI Weight Difference Report' },
      { id: 12, name: 'Damage Report (In & Out)' },
      { id: 13, name: 'Delayed Update On Pickup Report' },
      { id: 14, name: 'Daily EDI Ready Report' },
      { id: 15, name: 'Partial Arrival Checking Report' },
    ];
  }
}

