import { Component, OnDestroy } from '@angular/core';
import {
  NavigationCancel,
  NavigationEnd,
  NavigationError,
  NavigationStart,
  Router,
  RouterOutlet
} from '@angular/router';
import { Subscription } from 'rxjs';
import {
  trigger,
  transition,
  style,
  animate,
  query
} from '@angular/animations';
import { DarkModeWarningComponent } from './components/dark-mode-warning/dark-mode-warning.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  imports: [RouterOutlet, DarkModeWarningComponent],
  standalone: true,
  animations: [
    trigger('routeAnimations', [
      transition('* <=> *', [
        query(':enter', [
          style({
            opacity: 0,
            transform: 'translateY(20px)'
          }),
          animate('1200ms ease-out', style({
            opacity: 1,
            transform: 'translateY(0)'
          }))
        ], { optional: true })
      ])
    ])
  ]
})
export class AppComponent implements OnDestroy {
  title = 'wedding-web';

  progress = 0;
  progressVisible = false;

  private progressTimer?: ReturnType<typeof setInterval>;
  private hideTimer?: ReturnType<typeof setTimeout>;
  private readonly routerSubscription: Subscription;

  constructor(router: Router) {
    this.routerSubscription = router.events.subscribe(event => {
      if (event instanceof NavigationStart) {
        this.startProgress();
      } else if (
        event instanceof NavigationEnd ||
        event instanceof NavigationCancel ||
        event instanceof NavigationError
      ) {
        this.finishProgress();
      }
    });
  }

  ngOnDestroy(): void {
    this.routerSubscription.unsubscribe();
    this.clearTimers();
  }

  private startProgress(): void {
    this.clearTimers();
    this.progress = 8;
    this.progressVisible = true;

    // Slowly approaches 90 % until navigation finishes
    this.progressTimer = setInterval(() => {
      this.progress += (90 - this.progress) * 0.1;
    }, 200);
  }

  private finishProgress(): void {
    this.clearTimers();
    this.progress = 100;
    this.hideTimer = setTimeout(() => {
      this.progressVisible = false;
      this.progress = 0;
    }, 500);
  }

  private clearTimers(): void {
    clearInterval(this.progressTimer);
    clearTimeout(this.hideTimer);
  }

  isMultiCardRoute(outlet: RouterOutlet): boolean {
    if (!outlet || !outlet.isActivated) {
      return false;
    }

    const path = outlet.activatedRoute.routeConfig?.path;

    return path === 'place-page' || path === 'guests-page' || path === 'gallery-page';
  }

  prepareRoute(outlet: RouterOutlet): string {
    if (!outlet || !outlet.isActivated) {
      return '';
    }

    return (
      outlet.activatedRouteData?.['animation'] ??
      outlet.activatedRoute?.routeConfig?.path ??
      ''
    );
  }
}
