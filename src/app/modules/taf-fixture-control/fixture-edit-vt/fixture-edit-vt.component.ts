import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FixtureControlService } from 'src/app/services/fixture-control.service';

@Component({
  selector: 'app-fixture-edit',
  templateUrl: './fixture-edit-vt.component.html',
  // styleUrls: ['./fixture-edit-vt.component.css']
})

export class FixtureEditVTComponent {
  fixtureName = 'STAF - VT - SD';
  fixtureID = 2;
  fixture: any = {
    name: '',
    testBenchVersion: '',
    supportedTests: []
  };

  tagFile: File | null = null;

  selectedRegion = '';
  searchQuery = '';
  regions: string[] = [];
  gateways: any[] = [];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private fixtureService: FixtureControlService
  ) {}

  ngOnInit(): void {
    const routeParam = this.route.snapshot.paramMap.get('name');
    if (routeParam) this.fixtureName = routeParam;
    this.loadFixtureDetails();
    this.loadAllReaders();
  }

  loadFixtureDetails(): void {
    this.fixtureService.getFixtureDetails(this.fixtureID).subscribe({
      next: data => {
        this.fixture = data;
      },
      error: err => {
        console.error('Failed to load fixture details:', err);
      }
    });
  }

  loadSupportedTests(): void {
    this.fixtureService.getSupportedTests(this.fixtureName).subscribe({
      next: (tests) => {
        this.fixture.supportedTests = tests;
      }
    });
  }

  loadAllReaders(): void {
    this.fixtureService.getAllFixtureReaders().subscribe({
      next: (readers) => {
        // filter readers to this fixture
        const mine = (readers || []).filter((r: any) => r.fixture_id === 2);

        // map to UI model
        this.gateways = mine.map((r: any) => ({
          id: r.id,
          region: r.additional_info?.region ?? 'Unknown',
          name: r.name,
          ip: r.hostaddress ?? '',
          interferer: (r.additional_info?.dut_or_interferer || '').toLowerCase() === 'interferer'
        }))
      }
    })
  }

  /* 
  toggleInterferer(reader: any) {
    reader.interferer = !reader.interferer;
  }
  */

  handleFileUpload(event: any): void {
    const file = event.target.files?.[0];
    if (file) {
      this.fixtureService.uploadTags(this.fixtureName, file).subscribe({
        next: () => alert('Tag file uploaded successfully.'),
        error: err => {
          console.error('Upload failed:', err);
          alert('Failed to upload tag file.');
        }
      });
    }
  }

  /* 
  filterGateways(): any[] {
    return this.gateways.filter(g =>
      g.region === this.selectedRegion &&
      g.name.toLowerCase().includes(this.searchQuery.toLowerCase())
    );
  }
  */
  filterGateways(): any[] {
    return this.gateways.filter(g =>
      (!this.selectedRegion || g.region === this.selectedRegion) &&
      (!this.searchQuery || g.name.toLowerCase().includes(this.searchQuery.toLowerCase()))
    );
  }

  goBack(): void {
    this.router.navigate(['/fixture-control']);
  }
}
