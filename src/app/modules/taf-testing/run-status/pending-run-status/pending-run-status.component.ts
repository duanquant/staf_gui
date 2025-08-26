import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {ConfirmationService, MessageService} from 'primeng/api';
import {Router} from '@angular/router';
import {RunStatusService} from 'src/app/core/services/run-status.service';
import {take} from 'rxjs';
import {TestDetail, TestRunStatus} from 'src/app/core/models/TestDetailModel';
import {AuthenticationService} from 'src/app/core/services/authentication.service';
@Component({
  selector: 'staf-pending-run-status',
  templateUrl: './pending-run-status.component.html',
  styleUrls: ['./pending-run-status.component.css'],
  providers: [ConfirmationService, MessageService],
})
export class PendingRunStatusComponent implements OnInit {
  @Input() run_name = '';
  @Input() testId!: number;
  @Input() created_by!: number;
  @Input() reservation_id = 0;
  @Output() testRunEvent = new EventEmitter<number>();
  pageTitle = '';
  testDetails: TestDetail = {};
  user_id = 0;
  tokenData: any;
  testRunLog: any = {};
  elapsed = '';
  debugMode = false;

  reservation: any = [];
  reserved_from: any;
  reserved_to: any;

  constructor(
    private router: Router,
    private confirmationService: ConfirmationService,
    private messageService: MessageService,
    private runStatusService: RunStatusService,
    private authenticationService: AuthenticationService
  ) {}

  ngOnInit(): void {
    this.pageTitle = 'STAF test executor - ' + this.run_name;
    this.tokenData = this.authenticationService.decodeJwtToken();
    this.user_id = this.tokenData.identity;
    this.getTestStatus(this.run_name);
    this.getTestRunLog(this.run_name);
    this.getReservationList(this.reservation_id);
  }
  getTestStatus(run_name: string) {
    this.runStatusService
      .getTestStatus(run_name)
      .pipe(take(1))
      .subscribe({
        next: (data: TestDetail) => {
          this.testDetails.current_run = this.initializeTestRunStatus();
          this.testDetails.next_run = this.initializeTestRunStatus();
          this.testDetails.this_run = this.initializeTestRunStatus();
          this.testDetails = data;
          if (
            this.testDetails.current_run &&
            this.testDetails.current_run.completed_tests &&
            this.testDetails.current_run.total_tests
          ) {
            this.testDetails.current_run.percentage = this.calculatePercentage(
              this.testDetails.current_run.completed_tests,
              this.testDetails.current_run.total_tests
            );
          }
          if (
            this.testDetails.next_run &&
            this.testDetails.next_run.completed_tests &&
            this.testDetails.next_run.total_tests
          ) {
            this.testDetails.next_run.percentage = this.calculatePercentage(
              this.testDetails.next_run.completed_tests,
              this.testDetails.next_run.total_tests
            );
          }
          if (
            this.testDetails.this_run &&
            this.testDetails.this_run.completed_tests &&
            this.testDetails.this_run.total_tests
          ) {
            this.testDetails.this_run.percentage = this.calculatePercentage(
              this.testDetails.this_run.completed_tests,
              this.testDetails.this_run.total_tests
            );
          }
        },
        error: (error) => {
          this.handleError('Error loading test run status!');
        },
      });
  }
  calculatePercentage(completed_tests: number, total_tests: number) {
    return Math.trunc((completed_tests * 100) / total_tests);
  }
  initializeTestRunStatus() {
    return <TestRunStatus>{
      user: '',
      percentage: 0,
      total_tests: 0,
      completed_tests: 0,
      estimated_time: 0,
    };
  }
  getTestRunLog(run_name: string) {
    this.runStatusService
      .getTestRunLog(run_name)
      .pipe(take(1))
      .subscribe({
        next: (data: any) => {
          this.debugMode = data.debug_mode;
          const startDate = new Date(data.started_at).getTime();
          const endDate = new Date(data.finished_at).getTime();
          const milisecondsDiff = endDate - startDate;
          this.elapsed =
            Math.floor(milisecondsDiff / (1000 * 60 * 60)).toLocaleString(undefined, {
              minimumIntegerDigits: 2,
            }) +
            ':' +
            (Math.floor(milisecondsDiff / (1000 * 60)) % 60).toLocaleString(undefined, {
              minimumIntegerDigits: 2,
            }) +
            ':' +
            (Math.floor(milisecondsDiff / 1000) % 60).toLocaleString(undefined, {
              minimumIntegerDigits: 2,
            });
          this.testRunLog = data;
          const test_type = data.test_type_name;
          // const reader = data.reader;
          const region = data.region_name;
          // this.testRunLog.fixtureName = data.fixture_name;
          // this.testRunLog.supportedTestGroup = '' + test_type.split('.')[0];
          // this.testRunLog.supportedTestName = '' + test_type.split('.')[1];
          // this.testRunLog.readerName = '' + reader.split('.')[1];
          // this.testRunLog.regionName = '' + region.split('.')[1];
          // this.testRunLog.rfModeName = this.getSecondPartArrayJoin(data.rf_mode);
          // this.testRunLog.channelName = this.getSecondPartArrayJoin(data.channel);
          // this.testRunLog.powerName = data.tx_power.map((num: number) => num / 100).join();
          // this.testRunLog.blfName = this.getSecondPartArrayJoin(data.blf_offset);
          // this.testRunLog.timesName = this.getSecondPartArrayJoin(data.t1_time);
          // this.testRunLog.versionName = data.fw_version;
          // this.testRunLog.runStatus = data.test_run_status[0];
        },
        error: (error) => {
          this.handleError('Error loading test run status!');
        },
      });
  }
  getSecondPartArrayJoin(arr: any[]) {
    const temp: any = [];
    arr.forEach((x: any) => {
      if (x == 'hopping') {
        temp.push('Hopping');
      } else {
        temp.push(x.split('.')[1]);
      }
    });
    return temp.join();
  }
  getReservationList(reservation_id: number) {
    this.runStatusService
      .getReservationListDetails(reservation_id)
      .pipe(take(1))
      .subscribe({
        next: (data: any) => {
          this.reservation = data;
          this.reserved_from = data.reserved_from;
          this.reserved_to = data.reserved_to;
        },
        error: (error) => {
          console.log(error);
          this.handleError('Error loading test reservation!');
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
    // setTimeout(() => {
    //   this.router.navigate(['staf']);
    // }, 3000);
  }
  cancelRun() {
    this.confirmationService.confirm({
      message: 'Do you want to cancel this run?',
      header: 'Cancel Confirmation',
      acceptLabel: 'Continue',
      rejectLabel: 'Discard',
      icon: 'pi pi-info-circle',
      accept: () => {
        this.runStatusService
          .stopTestRun(this.testId)
          .pipe(take(1))
          .subscribe({
            next: (data) => {
              this.messageService.clear();
              this.messageService.add({
                severity: 'success',
                summary: 'Confirmed',
                detail: 'Run cancelled successfully!',
              });
              setTimeout(() => {
                this.router.navigate(['staf']);
              }, 3000);
            },
            error: (error) => {
              this.handleError('Error cancelling test!');
            },
          });
      },
    });
  }
}
