import { Component, OnInit, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

// TODO: import the Angular Material modules you need and add them to `imports`
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { UserService } from '../../services/user.service';
import { User } from '../../models/user.model';


@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [
    RouterLink,
    MatTableModule,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './user-list.component.html',
})
export class UserListComponent implements OnInit {
  private readonly userService = inject(UserService);
  private readonly router = inject(Router);

  // Resources for Table
  displayedColumns: string[] = ['id', 'name', 'email', 'company', 'actions'];
  dataSource = new MatTableDataSource<User>([]);

  ngOnInit(): void {
    this.userService.getUsers().subscribe({
      next: (data) => {
        // Load user data into MatTableDataSource
        this.dataSource.data = data;
      },
      error: (err) => {
        // Redirect to error page with state
        this.router.navigate(['/error'], { 
          state: { 
            code: err.status || 500, 
            message: err.message || 'Internal Server Error' 
          } 
        });
      },
    });
  }

  // The filtering method triggered every time you type in the search bar
  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
}
