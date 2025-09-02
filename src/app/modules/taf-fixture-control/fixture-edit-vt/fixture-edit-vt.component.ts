import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EditFixtureControlService } from 'src/app/core/services/edit-fixture-control.service';

@Component({
  selector: 'staf-fixture-edit-vt',
  templateUrl: './fixture-edit-vt.component.html',
  styleUrls: ['./fixture-edit-vt.component.css']
})

export class FixtureEditVTComponent {
  pageTitle = "Fixture Details"; 
  fixtureName = '';
  fixtureID = 3; // hardcoded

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
    private fixtureService: EditFixtureControlService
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

          // IP edit state
          isEditing: false,
          tempIp: r.hostaddress ?? '',
          saving: false,

          // interferer edit state
          isInterfEditing: false,
          tempInterferer: r?.is_interferer === true,
          savingInterf: false,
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

  startEditIp(row: any) {
    row.tempIp = row.ip;
    row.isEditing = true;
  }

  saveIp(row: any) {
    // normalize + short-circuit if unchanged
    const newIp = (row.tempIp || '').trim();
    if (newIp === row.ip) {
      row.isEditing = false;
      return;
    }

    row.saving = true;
    console.log(row.id, newIp);
    this.fixtureService.updateFixtureReader(row.id, { hostaddress: newIp }).subscribe({
      next: () => {
        row.ip = newIp;
        row.isEditing = false;
        row.saving = false;
      },
      error: (err) => {
        console.error('Failed to save IP:', err);
        // revert
        row.tempIp = row.ip;
        row.isEditing = false;
        row.saving = false;
        alert('Failed to save IP address.');
      }
    });
  }

  startEditInterferer(row: any) {
    row.tempInterferer = !!row.interferer;
    row.isInterfEditing = true;
  }

  saveInterferer(row: any) {
    const newVal = !!row.tempInterferer;
    if (newVal === row.interferer) { // nothing changed
      row.isInterfEditing = false;
      return;
    }

    row.savingInterf = true;
    this.fixtureService.updateFixtureReader(row.id, { is_interferer: newVal }).subscribe({
      next: () => {
        row.interferer = newVal;
        row.isInterfEditing = false;
        row.savingInterf = false;
      },
      error: (err) => {
        console.error('Failed to save interferer:', err);
        row.tempInterferer = row.interferer; // revert UI value
        row.isInterfEditing = false;
        row.savingInterf = false;
        alert('Failed to save interferer status.');
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/fixture-control']);
  }
}
