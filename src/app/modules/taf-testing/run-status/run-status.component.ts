import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {MessageService} from 'primeng/api';
import {take} from 'rxjs';
import {RunStatusService} from 'src/app/core/services/run-status.service';

@Component({
  selector: 'app-run-status',
  templateUrl: './run-status.component.html',
  styleUrls: ['./run-status.component.css'],
  providers: [MessageService],
})
export class RunStatusComponent implements OnInit {
  run_name = '';
  runStatus = '';
  test_id = 0;
  reservation_id = 0;
  status = 0;
  created_by = 0;
  debugMode = false;
  estTime = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private messageService: MessageService,
    private runStatusService: RunStatusService
  ) {}

  ngOnInit(): void {
    this.run_name += this.route.snapshot.paramMap.get('run_name');
    this.getRunStatus(this.run_name);
  }
  getRunStatus(run_name: string) {
    this.runStatusService
      .getTestRunLog(run_name)
      .pipe(take(1))
      .subscribe({
        next: (data: any) => {
          if (!data.test_run_status[0] || data.test_run_status[0] == 'CANCELLED') {
            this.handleError();
          } else {
            this.created_by = data.created_by_id;
            this.test_id = data.id;
            this.reservation_id = data.reservation_id;
            this.runStatus = data.test_run_status[0];
            this.debugMode = data.debug_mode;
            this.estTime = data.estimated_time;
          }
        },
        error: () => {
          this.handleError();
        },
      });
  }
  testRun(status: number): void {
    this.runStatus = '' + status;
  }
  handleError() {
    this.runStatus = '';
    this.messageService.clear();
    this.messageService.add({
      severity: 'error',
      summary: 'Error',
      detail: 'Error loading test run status!',
    });
    setTimeout(() => {
      this.router.navigate(['staf']);
    }, 3000);
  }
}
