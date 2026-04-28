import { Component, OnInit } from '@angular/core';
import { Reportservice } from '../../services/reportservice';

@Component({
  selector: 'app-report',
  standalone: true,
  imports: [],
  templateUrl: './report.html',
  styleUrl: './report.css',
})
export class Report implements OnInit {
  reports: any[] = [];

  constructor(private reportService: Reportservice) { }

  ngOnInitngOnInit(): void {
    throw new Error('Method not implemented.');
  }
  ngOnInit(): void {
    this.getReports();
  }

  getReports() {
    this.reports = this.reportService.getReports();
  }

  openReport(report: any) {
    console.log('Opening report:', report);

    // Example navigation or API call
    // this.router.navigate([report.route]);

    alert(`Opening ${report.name}`);
  }

}
