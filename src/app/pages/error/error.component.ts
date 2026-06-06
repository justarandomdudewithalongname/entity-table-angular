import { Component, inject } from '@angular/core'; // Removed OnInit
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-error',
  standalone: true,
  imports: [MatCardModule, MatButtonModule, MatIconModule],
  templateUrl: './error.component.html'
})
export class ErrorComponent {
  private readonly router = inject(Router);

  errorCode: string = '404';
  errorMessage: string = 'Page Not Found';

  constructor() {
    // Signal containing current page navigation
    const navigation = this.router.currentNavigation();
    // If for example /users redirects this page, we pass in a state we can read
    const state = navigation?.extras.state as { code: number; message: string };
    
    if (state) {
      this.errorCode = state.code.toString();
      this.errorMessage = state.message;
    }
  }

  goBack(): void {
    this.router.navigate(['/users']);
  }
}