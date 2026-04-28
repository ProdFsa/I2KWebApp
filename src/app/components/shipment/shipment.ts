import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, FormsModule } from '@angular/forms';
import { ShipmentService } from '../../services/shipmentservice';

@Component({
  selector: 'app-shipment',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './shipment.html',
  styleUrl: './shipment.css'
})
export class Shipment implements OnInit {

  form!: FormGroup;

  csrList: string[] = [];
  ediStatusList: string[] = [];
  carrierList: string[] = [];
  vipAccounts: string[] = [];

  data: any[] = [];

  constructor(private fb: FormBuilder, private service: ShipmentService) { }

  ngOnInit(): void {
    this.form = this.fb.group({
      mawb: [''],
      hawb: [''],
      ataFrom: [''],
      ataTo: [''],
      etaFrom: [''],
      etaTo: [''],
      actualFrom: [''],
      actualTo: [''],
      csrName: [''],
      ediStatus: [''],
      ediReadyFrom: [''],
      ediReadyTo: [''],
      vipAccount: [''],
      carrierCode: [''],
      flightNumber: [''],
      consigneeName: [''],
      shipperName: ['']
    });

    this.service.getDropdownData().subscribe(res => {
      this.csrList = res.csrList;
      this.ediStatusList = res.ediStatusList;
      this.carrierList = res.carrierList;
      this.vipAccounts = res.vipAccounts;
    });
    // ✅ Load default data
    this.loadInitialData();
  }

  loadInitialData() {
    this.service.searchShipments({}).subscribe(res => {
      this.data = res;
    });
  }


  search() {
    this.service.searchShipments(this.form.value).subscribe(res => {
      this.data = res;
    });
  }

  reset() {
    this.form.reset();
    this.data = [];
    this.loadInitialData();
  }
  // ✅ DELETE METHOD
  deleteRow(id: number) {
    const confirmDelete = confirm('Are you sure you want to delete this record?');

    if (confirmDelete) {
      this.service.deleteShipment(id).subscribe(() => {
        // refresh data
        this.loadInitialData();
      });
    }
  }

  onFileSelected(event: any, type: 'MAWB' | 'HAWB') {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = (e: any) => {
      const content = e.target.result;

      // 👉 simple CSV parsing (for demo)
      const rows = content.split('\n').map((row: string) => row.split(','));

      // Remove header
      rows.shift();

      const parsedData = rows.map((r: any, index: number) => ({
        id: Date.now() + index,
        hawb: r[0],
        ataDate: r[1],
        ediHawbPiece: Number(r[2]),
        ediHawbWeight: Number(r[3]),
        shipper: r[4],
        consignee: r[5],
        csr: r[6],
        ediStatus: r[7],
        noticeDate: r[8]
      }));

      // 👉 Load into table
      this.data = parsedData;
    };

    reader.readAsText(file);
  }

  //WHEN WE USE API THAT TIME REMOVE ABOVE CODE

  //   onFileSelected(event: any, type: 'MAWB' | 'HAWB') {
  //   const file = event.target.files[0];
  //   if (!file) return;

  //   this.service.uploadFile(file, type).subscribe({
  //     next: (res: any) => {
  //       console.log('Upload success', res);

  //       // 👉 update table if API returns data
  //       if (res && res.data) {
  //         this.data = res.data;
  //       }
  //     },
  //     error: (err) => {
  //       console.error('Upload failed', err);
  //     }
  //   });
  // }
}