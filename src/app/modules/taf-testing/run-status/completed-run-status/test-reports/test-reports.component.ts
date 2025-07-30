import {Component, Input, OnInit} from '@angular/core';
import {ConfirmationService, MessageService} from 'primeng/api';
import {take} from 'rxjs';
import {ReportService} from 'src/app/core/services/report.service';

@Component({
  selector: 'staf-test-reports',
  templateUrl: './test-reports.component.html',
  styleUrls: ['./test-reports.component.css'],
  providers: [ConfirmationService, MessageService],
})
export class TestReportsComponent implements OnInit {
  @Input() test_id = 0;
  reports: any = [];

  constructor(private messageService: MessageService, private reportService: ReportService) {}

  ngOnInit(): void {
    this.getReportList(this.test_id);
  }
  getReportList(test_id: number) {
    this.reportService
      .getReportList(test_id)
      .pipe(take(1))
      .subscribe({
        next: (data: any) => {
          this.reports = data;
        },
        error: (error) => {
          this.handleError('Error loading test report!');
        },
      });
  }
  handleError(msg: string) {
    this.messageService.clear();
    this.messageService.add({
      severity: 'error',
      summary: 'Error',
      detail: msg,
    });
  }
  download(url: any) {
    window.open(url);
  }
}
