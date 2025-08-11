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

  /* original static:
  fixture = {
    name: 'STAF - VT - SD',
    testBenchVersion: 'test-bench-version',
    supportedTests: ['Time Position', 'Read Rate', 'Cycle Time', 'Unique Tags']
  };

  tagFile: File | null = null;

  selectedRegion = 'FGX';
  searchQuery = '';

  regions = ['FGX', 'EU1', 'EU2', 'JP'];

  gateways = Array.from({ length: 15 }, (_, i) => ({
    region: 'FGX',
    name: `Reader-${i + 1}`,
    ip: `192.168.1.${i + 1}`,
    interferer: false
  }));
  */

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private fixtureService: FixtureControlService
  ) {}

  ngOnInit(): void {
    const routeParam = this.route.snapshot.paramMap.get('name');
    if (routeParam) this.fixtureName = routeParam;
    this.loadFixtureDetails();
    this.loadReaders();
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

  loadReaders(): void {
    // parameter is fixtureID, not fixtureName
    this.fixtureService.getReaders(this.fixtureID).subscribe({
      next: data => {
        this.gateways = data;
        this.regions = [...new Set(data.map((r: any) => r.region))];
        if (!this.selectedRegion && this.regions.length > 0) {
          this.selectedRegion = this.regions[0];
        }
      },
      error: err => {
        console.error('Failed to load readers:', err);
      }
    });
  }

  /* original static:
  handleFileUpload(event: any) {
    const file = event.target.files?.[0];
    if (file) this.tagFile = file;
  }

  goBack() {
    this.router.navigate(['/fixture-control']);
  }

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

  /* original static:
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
