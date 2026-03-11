import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { interval } from 'rxjs';

@Component({
  selector: 'app-welcome',
  standalone: true,
  imports: [],
  templateUrl: './welcome.component.html',
  styleUrl: './welcome.component.css'
})
export class WelcomeComponent implements OnInit, OnDestroy {

  counter: number = 3;

  counterObs$ = interval(1000);
  counterSub$: any;

  constructor(private router: Router) {
    
  }

  ngOnInit(): void {
    this.counterSub$ = this.counterObs$.subscribe((val) => {
      if (this.counter > 0) {
        this.counter--;
      } else {
        this.router.navigate(['/login']);
      }
    });
  }

  ngOnDestroy(): void {
    this.counterSub$.unsubscribe();
  }

}
