import {Component, OnDestroy, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {MessageService} from 'primeng/api';
import {take} from 'rxjs';
import {AuthenticationService} from 'src/app/core/services/authentication.service';
import {ExecutorService} from 'src/app/core/services/executor.service';
import {WebSocketService} from 'src/app/core/services/web-socket.service';
import {environment} from 'src/environments/environment';

@Component({
  selector: 'app-test-suite-run',
  templateUrl: './test-suite-run.component.html',
  styleUrls: ['./test-suite-run.component.css'],
  providers: [MessageService],
})
export class TestSuiteRunComponent implements OnInit, OnDestroy {
  test_suite_id = '';
  execution_log: any = [];
  log_url = '';
  user_id = 0;
  tokenData: any;
  showReport = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private executorService: ExecutorService,
    private messageService: MessageService,
    private webSocketService: WebSocketService,
    private authService: AuthenticationService
  ) {}

  ngOnInit(): void {
    this.test_suite_id += this.route.snapshot.paramMap.get('id');
    this.tokenData = this.authService.decodeJwtToken();
    this.user_id = this.tokenData.identity;
    this.getRunStatus();
  }
  getRunStatus() {
    const token = this.authService.decodeJwtToken();
    let sid = null;
    if (token && token.jti) {
      sid = token.jti;
    }
    sid = sid + '_' + this.test_suite_id;
    this.webSocketService.startSocket();
    this.webSocketService.emit('join_room', {uid: sid});
    this.webSocketService.emit('get_test_suit_log', {suit_id: this.test_suite_id, uid: sid});
    this.webSocketService.listen('staf_suit_log').subscribe({
      next: (log: any) => {
        this.execution_log.push(log);

        if (log == 'completed') {
          this.showReport = true;
          this.messageService.add({
            severity: 'success',
            summary: 'Completed',
            detail: 'Test completed successfully!',
          });
        }
        if (log == 'FAILED' || log == 'failed') {
          this.showReport = true;
          this.messageService.add({
            severity: 'error',
            summary: 'Failed',
            detail: 'Test failed!',
          });
        }
      },
    });
  }
  getTestStatus() {
    let testStatus = 'Please wait...';
    if (this.showReport) {
      testStatus = '';
    }
    return testStatus;
  }
  getRunLogReport() {
    this.executorService
      .testSuiteLog(this.test_suite_id)
      .pipe(take(1))
      .subscribe({
        next: (data: any) => {
          this.log_url = data.report.test_log_files_s3_url;
          window.open(environment.baseUrl + this.log_url);
        },
        error: () => {
          this.handleError();
        },
      });
  }
  handleError() {
    this.messageService.clear();
    this.messageService.add({
      severity: 'error',
      summary: 'Error',
      detail: 'Error loading test suite run status!',
    });
    setTimeout(() => {
      this.router.navigate(['staf']);
    }, 3000);
  }
  ngOnDestroy(): void {
    this.webSocketService.socket.close();
  }
}
