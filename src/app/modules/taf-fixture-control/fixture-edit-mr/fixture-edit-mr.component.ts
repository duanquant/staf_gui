import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'staf-fixture-edit-mr',
  templateUrl: './fixture-edit-mr.component.html',
  styleUrls: ['./fixture-edit-mr.component.css'],
})
export class FixtureEditMRComponent {
  fixture = {
    name: 'STAF - MR - SD',
    testBenchVersion: 'v1.2.3',
    supportedTests: ['Read Rate', 'TDT vs Time']
  };

  searchQuery: string = '';
  selectedRegion: string = '';
  regions: string[] = ['FGX', 'EU1', 'EU2', 'JP'];

  readers = Array.from({ length: 24 }, (_, i) => ({
    region: this.regions[i % this.regions.length],
    name: `R80${i + 1}`,
    ip: ''
  }));

  readerSwitchRows = Array.from({ length: 4 }, (_, i) => ({
    location: i + 1,
    switchType: 'SP6T',
    name: `Switch-${i + 1}`,
    ip: '',
    expanded: false,
    ports: Array.from({ length: 6 }, (_, j) => ({
      number: j + 1,
      reader: null
    }))
  }));

  toggleCollapseReaderSwitchRows(index: number) {
    this.readerSwitchRows[index].expanded = !this.readerSwitchRows[index].expanded;
  }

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

  handleFileUpload(event: any) {
    const file = event.target.files[0];
    if (file) {
      console.log('File uploaded:', file.name);
      // handle upload logic
    }
  }

  filterReaders() {
    return this.readers.filter(reader =>
      (!this.searchQuery || reader.name.toLowerCase().includes(this.searchQuery.toLowerCase())) &&
      (!this.selectedRegion || reader.region === this.selectedRegion)
    );
  }

  goBack() {
    this.router.navigate(['/fixture-control']);
  }

  constructor(private router: Router) {}
}
