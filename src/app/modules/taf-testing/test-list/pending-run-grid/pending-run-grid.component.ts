import {Component, OnInit} from '@angular/core';
import {LazyLoadEvent, MessageService} from 'primeng/api';
import {take} from 'rxjs/operators';
import {TestListViewModel} from 'src/app/core/models/TestListViewModel';
import {TestRun} from 'src/app/core/models/TestRunModel';
import {StafListingService} from 'src/app/core/services/staf-listing.service';

@Component({
  selector: 'staf-pending-run-grid',
  templateUrl: './pending-run-grid.component.html',
  styleUrls: ['./pending-run-grid.component.css'],
  providers: [MessageService],
})
export class PendingRunGridComponent implements OnInit {
  pageTitle = 'Pending Runs';
  pendingRunList: TestRun[] = [];
  totalRecords = 0;
  rows = 10;
  loading = false;

  constructor(
    private stafListingService: StafListingService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.loading = true;
  }
  loadPendingRun(event: LazyLoadEvent) {
    this.loading = true;
    setTimeout(() => {
      this.stafListingService
        .getPendingList(<number>event.first + 1, <number>event.rows)
        .pipe(take(1))
        .subscribe({
          next: (data: TestListViewModel) => {
            this.pendingRunList = <TestRun[]>data.results;
            this.totalRecords = <number>data.total_rows;
            this.loading = false;
          },
          error: (error: any) => {
            this.loading = false;
            this.handleError();
          },
        });
    }, 100);
  }
  handleError() {
    this.messageService.clear();
    this.messageService.add({
      severity: 'error',
      summary: 'Error',
      detail: 'Error loading pending run list!',
    });
  }
}
