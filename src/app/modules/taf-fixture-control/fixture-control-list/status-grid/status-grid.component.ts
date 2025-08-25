import { Component, OnInit } from '@angular/core';
import { MessageService } from 'primeng/api';
import { take } from 'rxjs';
import { Router } from '@angular/router';
import { FixtureModel } from 'src/app/core/models/FixtureModel';
import { FixtureControlListingService } from 'src/app/core/services/fixture-control-listing.service';

@Component({
  selector: 'staf-status-grid',
  templateUrl: './status-grid.component.html',
  styleUrls: ['./status-grid.component.css'],
  providers:[MessageService]
})
export class StatusGridComponent implements OnInit {

  pageTitle = 'Fixture Availability';
  
  // raw API model
  fixtureList: FixtureModel[] =[];

  // current hard coded fixtures in order to access different pages for VT, MR, and SR
  fixtures = [
      { name: 'STAF - VT - SD', id: 3, available: true }, // fixture IDs are hardcoded currently
      { name: 'STAF - VT - BH', id: 1, available: false },
      { name: 'STAF - MR - SD', id: 1, available: true },
      { name: 'STAF - SR - SD', id: 2, available: true }
    ];
  
  constructor(
    private router: Router,
    private messageService: MessageService, 
    private fixtureControlListingService : FixtureControlListingService
  ) { }

  getEditRoute(fixtureName: string): string[] {
      if (fixtureName.includes('VT')) {
        return ['/fixture-control/edit-vt', fixtureName];
      } else if (fixtureName.includes('MR')) {
        return ['/fixture-control/edit-mr', fixtureName];
      } else if (fixtureName.includes('SR')) {
        return ['/fixture-control/edit-sr', fixtureName];
      } else {
        return null; // fallback: do nothing
      }
    }

  ngOnInit(): void {
    this.getFixtureAvailabilityList();
  }

  getFixtureAvailabilityList() {
    this.fixtureControlListingService
      .getFixtureAvailabilityList()
      .pipe(take(1))
      .subscribe({
        next: (data:FixtureModel) => {
          this.fixtureList = <FixtureModel[]>data; // not currently working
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