import {Component, Input, OnInit} from '@angular/core';
import {Router} from '@angular/router';
import {MessageService} from 'primeng/api';
import {take} from 'rxjs';
import {RunStatusService} from 'src/app/core/services/run-status.service';

@Component({
  selector: 'staf-completed-run-status',
  templateUrl: './completed-run-status.component.html',
  styleUrls: ['./completed-run-status.component.css'],
})
export class CompletedRunStatusComponent implements OnInit {
  @Input() run_name = '';
  @Input() runStatus = '';
  @Input() test_id = 0;
  @Input() reservation_id = 0;
  pageTitle = '';
  testRunLog: any = {};
  elapsed = '';
  debugMode = false;
  reservation: any = [];
  completedCaptures = 0;
  completedTests = 0;

  constructor(
    private router: Router,
    private messageService: MessageService,
    private runStatusService: RunStatusService
  ) {}
  ngOnInit(): void {
    this.pageTitle = 'STAF test executor - ' + this.run_name;
    this.getTestRunLog(this.run_name);
    this.getReservationList(this.reservation_id);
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
          this.completedCaptures = this.calculatePercentage(
            this.testRunLog.completed_captures,
            this.testRunLog.total_tests
          );
          this.completedTests = this.calculatePercentage(
            this.testRunLog.completed_tests,
            this.testRunLog.total_tests
          );
        },
        error: (error) => {
          this.handleError('Error loading test run status!');
        },
      });
  }
  calculatePercentage(completed_tests: number, total_tests: number) {
    return Math.trunc((completed_tests * 100) / total_tests);
  }
  getReservationList(reservation_id: number) {
    this.runStatusService
      .getReservationList(reservation_id)
      .pipe(take(1))
      .subscribe({
        next: (data: any) => {
          this.reservation = data;
        },
        error: (error) => {
          this.handleError('Error loading test reservation!');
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
}
