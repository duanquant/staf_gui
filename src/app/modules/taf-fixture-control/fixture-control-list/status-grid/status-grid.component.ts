import { Component, OnInit } from '@angular/core';
import { MessageService } from 'primeng/api';
import { take } from 'rxjs/operators';
import { FixtureModel } from 'src/app/core/models/FixtureModel';
import { FixtureControlListingService } from 'src/app/core/services/fixture-control-listing.service';

interface FixtureRow {
  id: string;              // keep as string, because APIs expect stringified id
  name: string;
  available: boolean;
  type?: 'VT' | 'MR' | 'SR' | string; // from additional_info.fixture_type
}

@Component({
  selector: 'staf-status-grid',
  templateUrl: './status-grid.component.html',
  styleUrls: ['./status-grid.component.css'],
  providers:[MessageService]
})

export class StatusGridComponent implements OnInit {

  pageTitle = 'Fixture Availability';

  fixtures: FixtureRow[] = []; // <- table binds to this

  // old raw API model from TAF, kept for reference
  // fixtureList: FixtureModel[] =[];

  constructor(
    private messageService: MessageService,
    private fixtureControlListingService : FixtureControlListingService
  ) {}

  ngOnInit(): void {
    this.loadAvailabilityThenEnrich();
  }

  private loadAvailabilityThenEnrich() {
    // 1) show rows ASAP from availability API
    this.fixtureControlListingService.getFixtureAvailabilityList()
      .pipe(take(1))
      .subscribe({
        next: (availability: any[]) => {
          this.fixtures = (availability || []).map(a => ({
            id: String(a.fixture_id),
            name: a.label ?? '(unknown)',
            available: !!a.is_available
          }));

          // 2) enrich and fill the table with types from getAllFixtures (for routing)
          this.fixtureControlListingService.getAllFixtures()
            .pipe(take(1))
            .subscribe({
              next: (all: any[]) => {
                const byId = new Map<string, any>(
                  (all || []).map(f => [String(f.id), f])
                );
                this.fixtures = this.fixtures.map(row => {
                  const meta = byId.get(row.id);
                  return {
                    ...row,
                    type: meta?.additional_info?.fixture_type
                  };
                });
              },
              error: () => this.handleError()
            });
        },
        error: () => this.handleError()
      });
  }

  getEditRoute(item: FixtureRow): string[] | null {
    const fixtureName = item.name; // edit pages still take the name segment
    switch ((item.type || '').toUpperCase()) {
      case 'VT': return ['/fixture-control/edit-vt', fixtureName];
      case 'MR': return ['/fixture-control/edit-mr', fixtureName];
      case 'SR': return ['/fixture-control/edit-sr', fixtureName];
      default:   return null; // unknown type -> do nothing
    }
  }

  private handleError() {
    this.messageService.clear();
    this.messageService.add({
      severity: 'error',
      summary: 'Error',
      detail: 'Error loading fixture list!',
    });
  }
}
