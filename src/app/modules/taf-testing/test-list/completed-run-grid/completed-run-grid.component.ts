import {Component, OnInit, ViewChild} from '@angular/core';
import {LazyLoadEvent, MessageService} from 'primeng/api';
import {take} from 'rxjs/operators';
import {TestListViewModel} from 'src/app/core/models/TestListViewModel';
import {TestRun} from 'src/app/core/models/TestRunModel';
import {StafListingService} from 'src/app/core/services/staf-listing.service';

@Component({
  selector: 'staf-completed-run-grid',
  templateUrl: './completed-run-grid.component.html',
  styleUrls: ['./completed-run-grid.component.css'],
  providers: [MessageService],
})
export class CompletedRunGridComponent implements OnInit {
  completedRunList: TestRun[] = [];
  failedStoppedRunList: TestRun[] = [];
  completeTotalRecords = 0;
  totalRecords = 0;
  rows = 10;
  loading = false;

  constructor(
    private stafListingService: StafListingService,
    private messageService: MessageService
  ) {}

  ngOnInit() {
    this.loading = true;
  }
  loadCompletedRun(event: LazyLoadEvent) {
    this.loading = true;
    setTimeout(() => {
      this.stafListingService
        .getCompletedList(<number>event.first + 1, <number>event.rows, <string>event.sortField, (<number>event.sortOrder > 0?"asc":"desc"))
        .pipe(take(1))
        .subscribe({
          next: (data: TestListViewModel) => {
            this.completedRunList = <TestRun[]>data.results;
            this.completeTotalRecords = <number>data.total_rows;
            this.loading = false;
          },
          error: (error: any) => {
            this.loading = false;
            this.handleError('Error loading completed run list!');
          },
        });
    }, 100);
  }
  loadFailedStoppedRun(event: LazyLoadEvent) {
    this.loading = true;
    setTimeout(() => {
      this.stafListingService
        .getFailedStoppedList(<number>event.first + 1, <number>event.rows, <string>event.sortField, (<number>event.sortOrder > 0?"asc":"desc"))
        .pipe(take(1))
        .subscribe({
          next: (data: TestListViewModel) => {
            this.failedStoppedRunList = <TestRun[]>data.results;
            this.totalRecords = <number>data.total_rows;
            this.loading = false;
          },
          error: (error: any) => {
            this.loading = false;
            this.handleError('Error loading failed and stopped run list!');
          },
        });
    }, 100);
  }
  handleError(msg: string) {
    this.messageService.clear();
    this.messageService.add({
      severity: 'error',
      summary: 'Error',
      detail: msg,
    });
  }
}