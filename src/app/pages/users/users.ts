import { Component } from '@angular/core';
import { RouterModule, RouterOutlet } from "@angular/router";

@Component({
  selector: 'app-users',
  imports: [RouterOutlet, RouterModule],
  templateUrl: './users.html',
  styleUrl: './users.scss',
})
export class Users {}
