import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AppButtonComponent } from '../../shared/components/button/app-button.component';

@Component({
  selector: 'app-about-page',
  standalone: true,
  imports: [RouterLink, AppButtonComponent],
  templateUrl: './about.page.html',
  styleUrl: './about.page.css'
})
export class AboutPage {}
