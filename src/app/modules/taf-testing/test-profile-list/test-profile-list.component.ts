import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { ConfirmationService, LazyLoadEvent, MessageService } from 'primeng/api';
import { Table } from 'primeng/table';
import {take} from 'rxjs/operators';
import { AuthenticationService } from 'src/app/core/services/authentication.service';
import { StafListingService } from 'src/app/core/services/staf-listing.service';

@Component({
  selector: 'app-test-profile-list',
  templateUrl: './test-profile-list.component.html',
  styleUrls: ['./test-profile-list.component.css'],
  providers: [ConfirmationService, MessageService],
})
export class TestProfileListComponent implements OnInit {
  @ViewChild('profileTable') myTable!: Table;
  pageTitle = 'Test Profile';
  testProfileList: any[] = [];
  totalRecords = 0;
  rows = 10;
  loading = false;
  user_id = 0;
  tokenData: any;

  constructor(
    private router:Router,
    private stafListingService: StafListingService,
    private authenticationService: AuthenticationService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService
  ) {}

  ngOnInit() {
    this.tokenData = this.authenticationService.decodeJwtToken();
    this.user_id = this.tokenData.identity;
    this.loading = true;
  }
  loadProfileList(event: LazyLoadEvent) {
    this.loading = true;
    setTimeout(() => {
      this.stafListingService.getProfileList(<number>event.first + 1, <number>event.rows, this.user_id, <string>event.sortField, (<number>event.sortOrder > 0?"asc":"desc"))
      .pipe(take(1))
      .subscribe({
        next: (data: any) => {
          this.testProfileList = data.results;
          this.totalRecords = data.total_rows;
            for(let i=0;i<this.testProfileList.length;i++){
              if(this.testProfileList[i].test_suits.length){
                this.testProfileList[i]['test_suite_list'] = [...new Set(this.testProfileList[i].test_suits.map((item:any) => item.test_suite))];
                this.testProfileList[i]['sub_test_suite_list'] = [...new Set(this.testProfileList[i].test_suits.map((item:any) => item.sub_test_suite))];
              }
              else{
                this.testProfileList[i]['test_suite_list'] = '';
                this.testProfileList[i]['sub_test_suite_list'] = '';
              }
            }
          this.loading = false;
        },
        error: (error: any) => {
            this.loading = false;
            this.handleError('Error loading profile list!');
          },
        });    
    }, 100);
  }
  handleError(msg: string) {
    this.messageService.clear();
    this.messageService.add({
      severity: 'error',
      summary: 'Error',
      detail: msg,
    });
  }
  deleteProfile(profile_name:string){
    this.confirmationService.confirm({
      message: 'Do you want to delete this profile?',
      header: 'Delete Confirmation',
      acceptLabel: 'Continue',
      rejectLabel: 'Discard',
      icon: 'pi pi-info-circle',
      accept: () => {
        this.stafListingService
          .deleteProfile(profile_name)
          .pipe(take(1))
          .subscribe({
            next: (data: any) => {
              this.messageService.clear();
              this.messageService.add({
                severity: 'success',
                summary: 'Confirmed',
                detail: 'Profile deleted successfully!',
              });
              setTimeout(() => {
                this.myTable.first = 0;
                this.loadProfileList({first: 0, rows: this.rows});
              }, 500);
            },
            error: (error: any) => {
              this.handleError('Error delete profile!');
            },
          });
      },
    });
  }  
  runProfile(profile_name:string){
    this.router.navigate(['staf/test_profile', profile_name]);
  }
}