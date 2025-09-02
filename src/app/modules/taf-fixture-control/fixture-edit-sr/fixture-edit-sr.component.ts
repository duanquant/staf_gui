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
  selector: 'staf-fixture-edit-sr',
  templateUrl: './fixture-edit-sr.component.html',
  styleUrls: ['./fixture-edit-sr.component.css'],
})

export class FixtureEditSRComponent {
  pageTitle = "Fixture Details"; 
  fixtureName = '';
  fixtureID = 1; // hardcoded
  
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
    interferer: boolean | null; // persisted interferer (can be null)
    // IP editing state
    tempIp: string;
    isEditing: boolean;
    saving: boolean;
    // Interferer editing state
    tempInterferer: boolean;
    isInterfEditing: boolean;
    savingInterf: boolean;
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
    this.loadAllReaders();      // for both tabs
    this.loadReaderSwitches();  // for RFSW tab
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
      this.tagFile = file; // FIX LATER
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
        interferer: r?.is_interferer === true,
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
            interferer: i.interferer,
            // IP edit state
            tempIp: i.ip,
            isEditing: false,
            saving: false,
            // Interferer edit state
            tempInterferer: !!i.interferer,
            isInterfEditing: false,
            savingInterf: false,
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
        // filter to SR fixture and SP6T only (switch_type_id = 1)
        const mine = (rows || []).filter(
          (r: any) => r.fixture_id === this.fixtureID && r.switch_type_id === 1
        );

        // map actual rows
        const mapped: SwitchRow[] = mine.map((s: any) => ({
          id: s.id,
          location: s.location_id ?? 1,
          switchType: this.SWITCH_TYPE[s.switch_type_id] ?? `Type ${s.switch_type_id}`,
          name: s.name ?? '(unnamed)',
          ip: s.hostaddress ?? '',
          expanded: false,
          ports: Array.from({ length: 6 }, (_, i) => ({ number: i + 1, readerId: null })),
        }));

        // enforce the layout: 4 rows for Location 1, 1 row for Location 2
        const loc1 = mapped.filter(r => String(r.location) === '1');
        const loc2 = mapped.filter(r => String(r.location) === '2');

        while (loc1.length < 4) loc1.push(this.blankRow(1, `Switch-${loc1.length + 1}`));
        while (loc2.length < 1) loc2.push(this.blankRow(2, 'Switch-1'));

        this.readerSwitchRows = [...loc1, ...loc2];

        // for each actual switch (id > 0), load its port --> reader mapping
        this.readerSwitchRows.forEach(row => {
          if (row.id > 0) this.loadPathsForRow(row);
        });
      },
      error: err => console.error('Failed to load reader switches:', err),
    });
  }

  // fill row.ports from fixture_reader_switch_paths
  private loadPathsForRow(row: SwitchRow): void {
    this.fixtureService.getFixtureReaderSwitchPaths(row.id).subscribe({
      next: (paths) => {
        for (const p of paths || []) {
          // API ports are 0-based, must convert to 1-based for UI
          const portNum = Number(p?.port ?? 0) + 1;
          const masterReaderId = Number(p?.reader_id);
          const port = row.ports.find(x => x.number === portNum);
          if (port) port.readerId = Number.isFinite(masterReaderId) ? masterReaderId : null;
        }
      },
      error: err => console.error(`Failed to load paths for switch ${row.id}:`, err)
    });
  }

  toggleCollapse(index: number) {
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


  // switch selection switch
  switchSelectionSwitchRow = Array.from({ length: 1 }, (_, i) => ({
    location: i + 1,
    switchType: 'SP4T',
    name: `Switch-${i + 1}`,
    ip: '',
    expanded: false,
    ports: Array.from({ length: 4 }, (_, j) => ({
      number: j + 1,
      reader: null
    }))
  }));

  toggleCollapseReaderSelectionSwitchRow(index: number) {
    this.switchSelectionSwitchRow[index].expanded = !this.switchSelectionSwitchRow[index].expanded;
  }

  // antenna switches
  antennaSwitchRows = Array.from({ length: 4 }, (_, i) => ({
    location: null,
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
