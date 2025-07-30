import {HttpClientTestingModule} from '@angular/common/http/testing';
import {CUSTOM_ELEMENTS_SCHEMA} from '@angular/core';
import {ComponentFixture, fakeAsync, TestBed, tick} from '@angular/core/testing';
import {ConfirmationService, MessageService} from 'primeng/api';
import {of, throwError} from 'rxjs';
import {ReportService} from 'src/app/core/services/report.service';

import {TestReportsComponent} from './test-reports.component';

describe('TestReportsComponent', () => {
  let component: TestReportsComponent;
  let fixture: ComponentFixture<TestReportsComponent>;
  let reportService: ReportService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TestReportsComponent],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
      imports: [HttpClientTestingModule],
      providers: [ReportService, ConfirmationService, MessageService],
    }).compileComponents();
    reportService = TestBed.inject(ReportService);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TestReportsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call getReportList and get test files', fakeAsync(() => {
    const test_id = 2;
    const Response = [
      {
        'name': 'test_id',
        'url': 2,
      },
      {
        'name': 'test_log_files_s3_url',
        'url': 'log_url',
      },
      {
        'name': 'graph_plot_files_s3_url',
        'url': 'graph_url',
      },
      {
        'name': 'id',
        'url': 1,
      },
      {
        'name': 'spreadsheet_report_s3_url',
        'url': 'spread_url',
      },
      {
        'name': 'test_data_files_s3_url',
        'url': 'data_url',
      },
    ];

    spyOn(reportService, 'getReportList').and.returnValue(of(Response));
    component.getReportList(test_id);
    tick(1000);
    expect(component.reports).toEqual(Response);
  }));

  it('should call getReportList and handle error', fakeAsync(() => {
    const test_id = 2;
    component.reports = [];
    spyOn(reportService, 'getReportList').and.returnValue(throwError(() => new Error('Error')));
    component.getReportList(test_id);
    tick(3000);
    expect(component.reports).toEqual([]);
  }));

  it('should call download and download file', fakeAsync(() => {
    const url = 'log_url';
    component.download(url);
    window.open(url);
  }));
});
