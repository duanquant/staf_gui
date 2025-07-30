import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import {ConfirmationService, MessageService} from 'primeng/api';
import {Router} from '@angular/router';
import {take} from 'rxjs';
import {RunStatusService} from 'src/app/core/services/run-status.service';
import {WebSocketService} from 'src/app/core/services/web-socket.service';
import {AuthenticationService} from 'src/app/core/services/authentication.service';
@Component({
  selector: 'staf-current-run-status',
  templateUrl: './current-run-status.component.html',
  styleUrls: ['./current-run-status.component.css'],
  providers: [ConfirmationService, MessageService],
})
export class CurrentRunStatusComponent implements OnInit, OnDestroy {
  @Output() testRunEvent = new EventEmitter<number>();
  @Output() refreshData = new EventEmitter<number>();
  @Input() runName = '';
  @Input() testId!: number;
  @Input() created_by!: number;
  @Input() debugMode = false;
  @Input() estTime = 0;
  @ViewChild('scroll', {read: ElementRef})
  public scroll!: ElementRef<any>;
  user_id = 0;
  tokenData: any;
  testRunLog: any = {};
  elapsed = '';
  reservation: any = [];
  reserved_from: any;
  reserved_to: any;

  logs: string[] = [];
  testDetails = {
    completed_tests: 0,
    total_tests: 0,
    completed_captures: 0,
    status: '',
  };
  testCompleted = false;
  captureCompleted = false;
  captureCompletedFlag = false;
  math!: Math;
  autoScroll = false;

  constructor(
    private router: Router,
    private confirmationService: ConfirmationService,
    private messageService: MessageService,
    private runStatusService: RunStatusService,
    private webSocketService: WebSocketService,
    private authService: AuthenticationService
  ) {}

  ngOnInit(): void {
    this.tokenData = this.authService.decodeJwtToken();
    this.user_id = this.tokenData.identity;
    this.getTestLogs();
    this.getTestDetails();
    this.getTestRunLog(this.runName);
  }
  getCaptureProgress() {
    if (
      this.testDetails &&
      this.testDetails.total_tests &&
      this.testDetails.completed_captures === this.testDetails.total_tests &&
      !this.captureCompletedFlag
    ) {
      setTimeout(() => {
        this.captureCompleted = true;
      }, 1000);
      this.captureCompletedFlag = true;
    }
    if (
      this.testDetails &&
      this.testDetails.total_tests &&
      this.testDetails.completed_captures &&
      !this.captureCompleted
    ) {
      return Math.trunc((this.testDetails.completed_captures * 100) / this.testDetails.total_tests);
    } else {
      return 0;
    }
  }
  getTestProgress() {
    if (this.testDetails && this.testDetails.completed_tests && this.testDetails.total_tests) {
      return Math.trunc((this.testDetails.completed_tests * 100) / this.testDetails.total_tests);
    } else {
      return 0;
    }
  }
  getTestStatus() {
    const testStatus = 'Please wait...';
    if (this.testDetails && !this.captureCompleted) {
      return `${this.testDetails.completed_captures} / ${this.testDetails.total_tests} captures completed, estimated completion in ${this.estTime} minutes.`;
    }
    if (this.testDetails && this.captureCompleted) {
      return `${this.testDetails.completed_tests} / ${this.testDetails.total_tests} tests completed, estimated completion in ${this.estTime} minutes.`;
    }
    return testStatus;
  }
  getTestLogs() {
    const token = this.authService.decodeJwtToken();
    let sid = null;
    if (token && token.jti) {
      sid = token.jti;
      sid = sid + this.testId;
    }
    this.webSocketService.startSocket();
    this.webSocketService.emit('join_room', {uid: sid});
    this.webSocketService.emit('get_log', {test_id: this.testId, uid: sid});
    this.webSocketService.listen('staf_log').subscribe({
      next: (log: any) => {
        this.logs.push(log);
        if (this.autoScroll) {
          this.scrollBottom();
        }
      },
    });
  }
  autoScrollChange(event: any) {
    if (event.checked) {
      this.autoScroll = true;
    } else {
      this.autoScroll = false;
    }
  }
  public scrollBottom() {
    console.log(this.scroll.nativeElement.scrollTop);
    this.scroll.nativeElement.scrollTop = this.scroll.nativeElement.scrollHeight;
  }
  getTestDetails() {
    this.webSocketService.listen('test_detail').subscribe({
      next: (count: any) => {
        this.testDetails.completed_tests = count.completed_tests || 0;
        this.testDetails.total_tests = count.total_tests || 0;
        this.testDetails.completed_captures = count.completed_captures || 0;
        this.testDetails.status = count.status;
        console.log('Status:' + count.status);
        if (this.testDetails.status == 'COMPLETED') {
          this.testCompleted = true;
          this.messageService.add({
            severity: 'success',
            summary: 'Completed',
            detail: 'Test completed successfully!',
          });
          setTimeout(() => {
            this.refreshData.emit();
          }, 3000);
        }
        if (this.testDetails.status == 'FAILED') {
          this.testCompleted = true;
          this.messageService.add({
            severity: 'error',
            summary: 'Failed',
            detail: 'Test failed!',
          });
          setTimeout(() => {
            this.refreshData.emit();
          }, 3000);
        }
      },
    });
  }
  getTestRunLog(runName: string) {
    this.runStatusService
      .getTestRunLog(runName)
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
          const test_type = data.test_type;
          const reader = data.reader;
          const region = data.region;
          this.testRunLog.fixtureName = data.fixture_name;
          this.testRunLog.supportedTestGroup = '' + test_type.split('.')[0];
          this.testRunLog.supportedTestName = '' + test_type.split('.')[1];
          this.testRunLog.readerName = '' + reader.split('.')[1];
          this.testRunLog.regionName = '' + region.split('.')[1];
          this.testRunLog.rfModeName = this.getSecondPartArrayJoin(data.rf_mode);
          this.testRunLog.channelName = this.getSecondPartArrayJoin(data.channel);
          this.testRunLog.powerName = data.tx_power.map((num: number) => num / 100).join();
          this.testRunLog.blfName = this.getSecondPartArrayJoin(data.blf_offset);
          this.testRunLog.timesName = this.getSecondPartArrayJoin(data.t1_time);
          this.testRunLog.versionName = data.fw_version;
          this.testRunLog.runStatus = data.test_run_status[0];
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
  stopRun() {
    this.confirmationService.confirm({
      message: 'Do you want to stop this run?',
      header: 'Stop Confirmation',
      acceptLabel: 'Continue',
      rejectLabel: 'Discard',
      icon: 'pi pi-info-circle',
      accept: () => {
        this.runStatusService
          .stopTestRun(this.testId)
          .pipe(take(1))
          .subscribe({
            next: (data: any) => {
              this.messageService.clear();
              if (data.cancelled) {
                this.messageService.add({
                  severity: 'success',
                  summary: 'Stop Run',
                  detail: 'Run stopped successfully!',
                });
                setTimeout(() => {
                  this.router.navigate(['staf']);
                }, 3000);
              } else {
                this.messageService.add({
                  severity: 'info',
                  summary: 'Stop Run',
                  detail: 'Run could not be stopped since the test is already completed!',
                });
              }
            },
            error: () => {
              this.handleError('Error stopping test!');
            },
          });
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
    setTimeout(() => {
      this.router.navigate(['staf']);
    }, 3000);
  }
  getEstimatedTime() {
    return (
      this.testDetails.total_tests * this.estTime - this.testDetails.completed_tests * this.estTime
    );
  }
  ngOnDestroy(): void {
    this.webSocketService.socket.close();
  }
}
