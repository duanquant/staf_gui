import { Component, OnInit } from '@angular/core';
import { MessageService } from 'primeng/api';
import { take } from 'rxjs';
import { FixtureModel } from 'src/app/core/models/FixtureModel';
import { FixtureControlListingService } from 'src/app/core/services/fixture-control-listing.service';

@Component({
  selector: 'taf-status-grid',
  templateUrl: './status-grid.component.html',
  styleUrls: ['./status-grid.component.css'],
  providers:[MessageService]
})
export class StatusGridComponent implements OnInit {

  pageTitle = 'Fixture Availability';
  fixtureList: FixtureModel[] =[];
  constructor(private messageService: MessageService, private fixtureControlListingService:FixtureControlListingService) { }

  ngOnInit(): void {
    this.getFixtureAvailabilityList();
  }
  getFixtureAvailabilityList() {
    this.fixtureControlListingService
      .getFixtureAvailabilityList()
      .pipe(take(1))
      .subscribe({
        next: (data:FixtureModel) => {
          this.fixtureList = <FixtureModel[]>data;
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
      detail: 'Error loading fixture list!',
    });
  }
}