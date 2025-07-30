import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'staf-test-list',
  templateUrl: './test-list.component.html',
  styleUrls: ['./test-list.component.css']
})
export class TestListComponent implements OnInit  {
  pageTitle = "STAF Test Executor"; 
  menuItems: MenuItem[]=[];

  constructor(private router:Router){}

  ngOnInit() {
    this.menuItems = [
      {label: 'Create Test', icon: 'pi pi-plus', command: () => {
          this.addTest();
      }},
      {label: 'Choose Profile', icon: 'pi pi-save', routerLink: ['/staf/test_profile_list']}
    ];
  }
  addTest(){ 
    this.router.navigate(['staf/run_tests']);
  }
}
