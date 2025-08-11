import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'staf-fixture-control-list',
  templateUrl: './fixture-control-list.component.html',
  styleUrls: ['./fixture-control-list.component.css']
})
export class FixtureControlListComponent {
  pageTitle = "STAF Fixture Control"; 

  fixtures = [
    { name: 'STAF - VT - SD', available: true },
    { name: 'STAF - VT - BH', available: false },
    { name: 'STAF - MR - SD', available: true },
    { name: 'STAF - SR - SD', available: true }
  ];

  constructor(private router: Router) {}

  /*
  goToEdit(fixtureName: string) {
    this.router.navigate(['/fixture-control/edit', fixtureName]);
  }
  */

  getEditRoute(fixtureName: string): string[] {
    if (fixtureName.includes('VT')) {
      return ['/fixture-control/edit-vt', fixtureName];
    } else if (fixtureName.includes('MR')) {
      return ['/fixture-control/edit-mr', fixtureName];
    } else if (fixtureName.includes('SR')) {
      return ['/fixture-control/edit-sr', fixtureName];
    } else {
      return ['/fixture-control/edit-vt', fixtureName]; // fallback
    }
}

}