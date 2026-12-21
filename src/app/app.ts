import { Component, inject, signal } from '@angular/core';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { BreakpointObserver } from '@angular/cdk/layout';
import {
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet
} from '@angular/router';
import { AuthService } from './services/auth';

@Component({
  selector: 'app-root',
  imports: [MatSidenavModule,
    MatIconModule,
    MatListModule,
    MatButtonModule,
    RouterLink,
    RouterLinkActive,
    RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Miguel | Sales Management');
  private breakpointObserver = inject(BreakpointObserver);
  isMobile = signal(false);
  authService = inject(AuthService);

  constructor() {
    this.breakpointObserver.observe('(max-width:768px)')
      .subscribe(result => {
        this.isMobile.set(result.matches);
      })
  }

  private router = inject(Router);

  isLoggingOut = signal(false);

  logout(): void {
    if (this.isLoggingOut()) {
      return;
    }

    this.isLoggingOut.set(true);

    this.authService.logout().subscribe({
      next: () => {
        this.isLoggingOut.set(false);
        this.router.navigate(['/login']);
      },
      error: (error) => {
        this.isLoggingOut.set(false);
        console.error('Logout failed:', error);
      }
    });
  }
}
