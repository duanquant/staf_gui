import {Component, OnInit} from '@angular/core';
import {MessageService} from 'primeng/api';
import {take} from 'rxjs';
import {TestListViewModel} from 'src/app/core/models/TestListViewModel';
import {TestRun} from 'src/app/core/models/TestRunModel';
import {StafListingService} from 'src/app/core/services/staf-listing.service';

@Component({
  selector: 'staf-current-run-grid',
  templateUrl: './current-run-grid.component.html',
  styleUrls: ['./current-run-grid.component.css'],
  providers: [MessageService],
})
export class CurrentRunGridComponent implements OnInit {
  pageTitle = 'Current Run';
  currentRunList: TestRun[] = [];
  constructor(
    private stafListingService: StafListingService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.getCurrentList();
  }
  getCurrentList() {
    this.stafListingService
      .getCurrentList(1, 10)
      .pipe(take(1))
      .subscribe({
        next: (data: TestListViewModel) => {
          this.currentRunList = <TestRun[]>data.results;
        },
        error: (error: any) => {
          this.handleError();
        },
      });
  }
  handleError() {
    this.messageService.clear();
    this.messageService.add({
      severity: 'error',
      summary: 'Error',
      detail: 'Error loading current run list!',
    });
  }
}
