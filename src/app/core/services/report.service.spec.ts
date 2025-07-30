import {HttpClientTestingModule, HttpTestingController} from '@angular/common/http/testing';
import {TestBed} from '@angular/core/testing';
import {environment} from 'src/environments/environment';

import {ReportService} from './report.service';

describe('ReportService', () => {
  let service: ReportService;
  let httpController: HttpTestingController;
  const url = environment.baseUrl;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
    });
    service = TestBed.inject(ReportService);
    httpController = TestBed.inject(HttpTestingController);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should call getReportList and return report list', (test_id = 2) => {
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

    let actualResponse = {};
    service.getReportList(test_id).subscribe((data) => {
      actualResponse = data;
    });
    const req = httpController.expectOne({
      method: 'GET',
      url: `${url}/executor/test_file/${test_id}`,
    });
    req.flush(Response);
    httpController.verify();

    expect(actualResponse).toEqual(Response);
  });
});
