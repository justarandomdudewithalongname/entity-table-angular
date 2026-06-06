import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

// TODO: import the Angular Material modules you need and add them to `imports`
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-user-detail',
  standalone: true,
  imports: [
    MatProgressSpinnerModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './user-detail.component.html',
})
export class UserDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly userService = inject(UserService);

  // State properties
  user: User | null = null
  isLoading: boolean = true

  ngOnInit(): void {
    //Get the id from the url
    const idParam = this.route.snapshot.paramMap.get('id');
    const id = Number(idParam);

    this.userService.getUserById(id).subscribe({
      next: (data) => {
        // Load user data, stop loading animation
        this.user = data;
        this.isLoading = false;
      },
      error: (err) => {
        // Stop loading animation, redeirect to error page with state
        this.isLoading = false;

        this.router.navigate(['/error'], { 
          state: { 
            code: err.status || 500, 
            message: err.message || 'Internal Server Error' 
          } 
        });
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/users']);
  }
}
