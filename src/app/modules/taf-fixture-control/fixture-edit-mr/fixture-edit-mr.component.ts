import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EditFixtureControlService } from 'src/app/core/services/edit-fixture-control.service';
import { map } from 'rxjs/operators';

interface ReaderOption {
  fixtureReaderId: number;     // fixture_reader.id
  masterReaderId: number;      // reader_id (used by paths API)
  name: string;
  regions: string[];
  ip?: string;
}

interface Port {
  number: number;              // 1..6 in UI
  readerId: number | null;     // masterReaderId (paths.reader_id)
}

interface SwitchRow {
  id: number;                  // switch id from API (0 = placeholder)
  location: number | string;   // 1 | 2
  switchType: string;          // e.g. 'SP6T'
  name: string;
  ip: string;
  expanded: boolean;
  ports: Port[];               // 6 ports
}

@Component({
  selector: 'staf-fixture-edit-mr',
  templateUrl: './fixture-edit-mr.component.html',
  styleUrls: ['./fixture-edit-mr.component.css'],
})

export class FixtureEditMRComponent {
  pageTitle = "Fixture Details"; 
  fixtureName = '';
  fixtureID = 2; // hardcoded
  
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

  // readers tab
  selectedRegion = '';
  searchQuery = '';
  regions: string[] = [];

  readersTable: Array<{
    id: number;                 // fixture_reader.id
    regions: string[];
    location: number | null;
    name: string;
    ip: string;                 // persisted IP
    // IP editing state
    tempIp: string;
    isEditing: boolean;
    saving: boolean;
  }> = [];

  // dropdown options used in RFSW tab
  readers: ReaderOption[] = [];

  readerSwitchRows: SwitchRow[] = [];

  private SWITCH_TYPE: Record<number, string> = { 1: 'SP6T' }; // extend as needed
  
  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private fixtureService: EditFixtureControlService
  ) {}
  
  ngOnInit(): void {
    const routeParam = this.route.snapshot.paramMap.get('name');
    if (routeParam) this.fixtureName = routeParam;

    this.loadFixtureDetails();
    this.loadAllReaders();
    this.loadReaderSwitches();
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

  handleFileUpload(event: any) {
    const file = event.target.files[0];
    if (file) {
      console.log('File uploaded:', file.name);
      // handle upload logic FIX LATER
    }
  }

  // readers (for both tabs)
  private makeRegionList() {
    const s = new Set<string>();
    this.readersTable.forEach(r => (r.regions || []).forEach((nm: string) => s.add(nm)));
    this.regions = Array.from(s).sort();
  }

  loadAllReaders(): void {
    this.fixtureService.getAllFixtureReaders().pipe(
      map(rows => (rows || []).filter((r: any) => r.fixture_id === this.fixtureID)),
      map(rows => rows.map((r: any) => ({
        fixtureReaderId: r.id,
        masterReaderId: r.reader_id, // important: matches paths.reader_id
        name: r.name ?? '(unnamed)',
        ip: r.hostaddress ?? '',
        regions: Array.isArray(r?.reader?.regions) ? r.reader.regions.map((z:any)=>z?.name).filter(Boolean) : [],
        location: r?.location_id ?? null,
      })))
    ).subscribe({
      next: (items) => {
        // for dropdowns in RFSW tab
        this.readers = items;

        // for readers tab table
        this.readersTable = items.map((i) => ({
            id: i.fixtureReaderId,
            regions: i.regions,
            location: i.location,
            name: i.name,
            ip: i.ip,
            // IP edit state
            tempIp: i.ip,
            isEditing: false,
            saving: false,
          }));
        
        this.makeRegionList();
      },
      error: err => console.error('Failed to load readers:', err)
    });
  }

  filterReaders() {
    const q = (this.searchQuery || '').toLowerCase();
    return this.readersTable.filter(g =>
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

  // RFSW tab
  private blankRow(loc: number | string, name: string): SwitchRow {
    return {
      id: 0,
      location: loc,
      switchType: 'SP6T',
      name,
      ip: '',
      expanded: false,
      ports: Array.from({ length: 6 }, (_, i) => ({ number: i + 1, readerId: null })),
    };
  }

  loadReaderSwitches(): void {
    this.fixtureService.getAllFixtureReaderSwitches().subscribe({
      next: (rows) => {
        // MR fixture id and SP6T (switch_type_id = 1)
        const mine = (rows || []).filter(
          (r: any) => r.fixture_id === this.fixtureID && r.switch_type_id === 1
        );

        // index by location for easy placement
        const byLoc = new Map<string, any>();
        for (const r of mine) {
          const key = String(r.location_id ?? '');
          // if backend creates multiple rows per location, keep first one here.
          if (!byLoc.has(key)) byLoc.set(key, r);
        }

        // build exactly 4 rows, locations 1..4. use API row if present, else placeholder.
        const result: SwitchRow[] = [];
        for (let loc = 1; loc <= 4; loc++) {
          const api = byLoc.get(String(loc));
          if (api) {
            result.push({
              id: api.id,
              location: loc,
              switchType: this.SWITCH_TYPE[api.switch_type_id] ?? `Type ${api.switch_type_id}`,
              name: api.name ?? `Switch-${loc}`,
              ip: api.hostaddress ?? '',
              expanded: false,
              ports: Array.from({ length: 6 }, (_, i) => ({ number: i + 1, readerId: null })),
            });
          } else {
            result.push(this.blankRow(loc, `Switch-${loc}`));
          }
        }

        this.readerSwitchRows = result;

        // fill ports for real rows
        this.readerSwitchRows.forEach(row => {
          if (row.id > 0) this.loadPathsForRow(row);
        });
      },
      error: err => console.error('Failed to load reader switches (MR):', err),
    });
  }

  private loadPathsForRow(row: SwitchRow): void {
    this.fixtureService.getFixtureReaderSwitchPaths(row.id).subscribe({
      next: (paths) => {
        for (const p of paths || []) {
          // API is 0-based ports; UI is 1-based
          const portNum = Number(p?.port ?? 0) + 1;
          const masterReaderId = Number(p?.reader_id); // IMPORTANT: this matches readers[].masterReaderId
          const target = row.ports.find(pt => pt.number === portNum);
          if (target) target.readerId = Number.isFinite(masterReaderId) ? masterReaderId : null;
        }
      },
      error: err => console.error(`Failed to load paths for switch ${row.id}:`, err),
    });
  }

  toggleCollapseReaderSwitchRows(index: number) {
    this.readerSwitchRows[index].expanded = !this.readerSwitchRows[index].expanded;
  }

  // optional saves (wire when backend endpoints are defined)
  saveSwitchIP(row: SwitchRow) {
    if (!row.id) return;
    this.fixtureService.updateFixtureReaderSwitch(row.id, { hostaddress: row.ip })
      .subscribe({ next: () => {}, error: err => console.error('Failed to save IP:', err) });
  }

  savePort(row: SwitchRow, port: Port) {
    if (!row.id) return;
    this.fixtureService.upsertSwitchPath(row.id, {
      // backend expects 0-based port in your sample; convert back
      port: port.number - 1,
      reader_id: port.readerId
    }).subscribe({ next: () => {}, error: err => console.error('Failed to save port:', err) });
  }

  // save IP/port assignments later
  saveSwitchRow(index: number) {
    const row = this.readerSwitchRows[index];
    // TODO: call a PUT/PATCH endpoint (when defined) to save row.ip and row.ports mapping
    console.log('Save row', row);
  }

  // antenna switches
  antennaSwitchRows = Array.from({ length: 4 }, (_, i) => ({
    location: i + 1,
    name: `Switch-${i + 1}`,
    ip: '',
    expanded: false,
    ports: Array.from({ length: 2 }, (_, j) => ({
      number: j + 1,
      reader: null
    }))
  }));

  toggleCollapseAntennaSwitchRows(index: number) {
    this.antennaSwitchRows[index].expanded = !this.antennaSwitchRows[index].expanded;
  }

  goBack() {
    this.router.navigate(['/fixture-control']);
  }
}
