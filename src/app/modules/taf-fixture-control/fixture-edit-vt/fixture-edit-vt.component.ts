import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FixtureControlService } from 'src/app/services/fixture-control.service';

@Component({
  selector: 'app-fixture-edit',
  templateUrl: './fixture-edit-vt.component.html',
  // styleUrls: ['./fixture-edit-vt.component.css']
})

export class FixtureEditVTComponent {
  fixtureName = '';
  fixtureID = 1;
  // loading = true;

  fixture: {
    name: string;
    testBenchVersion: string;
    supportedTests: string[];
  } = {
    name: '',
    testBenchVersion: '',
    supportedTests: [],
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
    const routeParam = this.route.snapshot.paramMap.get('name') ?? '';
    if (routeParam) this.fixtureName = routeParam;
    this.loadFixtureDetails();
    this.loadAllReaders();
  }

  loadFixtureDetails(): void {
    this.fixtureService.getFixtureDetails(this.fixtureID).subscribe({
      next: data => {
        // { name, test_bench_version, test_types: [{id, name}, ...], ... }
        this.fixture = {
          name: data?.name ?? this.fixtureName,
          testBenchVersion: data?.test_bench_version ?? '',
          supportedTests: Array.isArray(data?.test_types)
            ? data.test_types.map((t: any) => t?.name).filter(Boolean)
            : [],
        };
      },
      error: err => {
        console.error('Failed to load fixture details:', err);
      }
    });
  }

  loadAllReaders(): void {
    this.fixtureService.getAllFixtureReaders().subscribe({
      next: (rows) => {
        // filter readers to this fixture
        const mine = (rows || []).filter((r: any) => r.fixture_id === this.fixtureID);

        // map readers → gateways
        this.gateways = mine.map((r: any) => ({
          id: r.id,
          // <-- map to an array of names
          regions: Array.isArray(r?.reader?.regions)
            ? r.reader.regions.map((t: any) => t?.name).filter(Boolean)
            : [],
          location: r?.location_id ?? null,
          name: r.name ?? '(unnamed)',
          ip: r.hostaddress ?? '',
          interferer: r?.is_interferer === true,
        }));

        // build unique region list for the filter dropdown
        const regionSet = new Set<string>();
        this.gateways.forEach(g => (g.regions || []).forEach((nm: string) => regionSet.add(nm)));
        this.regions = Array.from(regionSet).sort();
      },
      error: (err) => {
        console.error('Failed to load readers:', err);
      }
    });
  }

  filterGateways(): any[] {
    const q = (this.searchQuery || '').toLowerCase();
    return this.gateways.filter(g =>
      (!this.selectedRegion || (g.regions || []).includes(this.selectedRegion)) &&
      (!q || (g.name || '').toLowerCase().includes(q))
    );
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

  goBack(): void {
    this.router.navigate(['/fixture-control']);
  }
}
