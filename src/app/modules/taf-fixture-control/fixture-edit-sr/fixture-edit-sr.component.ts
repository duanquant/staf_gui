import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'staf-fixture-edit-sr',
  templateUrl: './fixture-edit-sr.component.html',
  styleUrls: ['./fixture-edit-sr.component.css'],
})

export class FixtureEditSRComponent {
  fixture = {
    name: 'STAF - SR - SD',
    testBenchVersion: 'v1.2.3',
    supportedTests: ['Read Rate', 'TDT vs Time']
  };

  searchQuery: string = '';
  selectedRegion: string = '';
  regions: string[] = ['FGX', 'EU1', 'EU2', 'JP'];

  readers = Array.from({ length: 30 }, (_, i) => ({
    region: this.regions[i % this.regions.length],
    name: `R80${i + 1}`,
    ip: ''
  }));

  // reader switches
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

  toggleCollapse(index: number) {
    this.readerSwitchRows[index].expanded = !this.readerSwitchRows[index].expanded;
  }

  // reader selection switch
  readerSelectionSwitchRow = Array.from({ length: 1 }, (_, i) => ({
    location: i + 1,
    switchType: 'SP4T',
    name: `Switch-${i + 1}`,
    ip: '',
    expanded: true,
    ports: Array.from({ length: 4 }, (_, j) => ({
      number: j + 1,
      reader: null
    }))
  }));

  toggleCollapseReaderSelectionSwitchRow(index: number) {
    this.readerSelectionSwitchRow[index].expanded = !this.readerSelectionSwitchRow[index].expanded;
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
