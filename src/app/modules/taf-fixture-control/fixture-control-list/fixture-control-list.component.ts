import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'staf-fixture-control-list',
  templateUrl: './fixture-control-list.component.html',
  styleUrls: ['./fixture-control-list.component.css']
})
export class FixtureControlListComponent {
  pageTitle = "STAF Fixture Control"; 

  constructor(private router: Router) {}
}