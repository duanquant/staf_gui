import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-fixture-edit-sr',
  templateUrl: './fixture-edit-sr.component.html',
  // styleUrls: ['./fixture-edit-sr.component.css']
})

export class FixtureEditSRComponent {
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

  constructor(private router: Router) {}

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

  filterGateways(): any[] {
    return this.gateways.filter(g =>
      g.region === this.selectedRegion &&
      g.name.toLowerCase().includes(this.searchQuery.toLowerCase())
    );
  }
}
