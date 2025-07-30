import {Component, OnInit, OnDestroy, Input} from '@angular/core';
import {Subscription, interval} from 'rxjs';

@Component({
  selector: 'app-count-down',
  templateUrl: './count-down.component.html',
  styleUrls: ['./count-down.component.css'],
})
export class CountDownComponent implements OnInit, OnDestroy {
  @Input() reserved_from: any;
  @Input() reserved_to: any;

  private subscription!: Subscription;
  validDataBlue = false;
  validDataGreen = false;
  validDataRed = false;

  public dateNow = new Date();

  milliSecondsInASecond = 1000;
  hoursInADay = 24;
  minutesInAnHour = 60;
  SecondsInAMinute = 60;

  public timeDifference: any;
  public secondsToDday: any;
  public minutesToDday: any;
  public hoursToDday: any;
  public daysToDday: any;

  public getTimeDifference() {
    if (new Date().getTime() <= new Date(this.reserved_from).getTime()) {
      this.timeDifference = new Date(this.reserved_from).getTime() - new Date().getTime();
      this.allocateTimeUnits(this.timeDifference);
      this.validDataBlue = true;
      this.validDataGreen = false;
      this.validDataRed = false;
    } else if (
      new Date(this.reserved_from).getTime() < new Date().getTime() &&
      new Date().getTime() <= new Date(this.reserved_to).getTime()
    ) {
      this.timeDifference = new Date(this.reserved_to).getTime() - new Date().getTime();
      this.allocateTimeUnits(this.timeDifference);
      this.validDataBlue = false;
      this.validDataGreen = true;
      this.validDataRed = false;
    } else if (new Date().getTime() > new Date(this.reserved_to).getTime()) {
      this.timeDifference = new Date(this.reserved_to).getTime() - new Date().getTime();
      this.allocateTimeUnits(this.timeDifference);
      this.validDataBlue = false;
      this.validDataGreen = false;
      this.validDataRed = true;
    }
  }

  public allocateTimeUnits(timeDifference: any) {
    this.secondsToDday = Math.floor(
      (timeDifference / this.milliSecondsInASecond) % this.SecondsInAMinute
    );
    this.minutesToDday = Math.floor(
      (timeDifference / (this.milliSecondsInASecond * this.minutesInAnHour)) % this.SecondsInAMinute
    );
    this.hoursToDday = Math.floor(
      (timeDifference /
        (this.milliSecondsInASecond * this.minutesInAnHour * this.SecondsInAMinute)) %
        this.hoursInADay
    );
    this.daysToDday = Math.floor(
      timeDifference /
        (this.milliSecondsInASecond *
          this.minutesInAnHour *
          this.SecondsInAMinute *
          this.hoursInADay)
    );
  }

  ngOnInit() {
    this.subscription = interval(1000).subscribe((x) => {
      this.getTimeDifference();
    });
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
