import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-loader',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './loader.html',
  styleUrl: './loader.scss'
})
export class LoaderComponent {
  /** Show as a full-page overlay (true) or a local card overlay (false). */
  @Input() fullScreen = true;

  /** Optional label shown below the spinner. */
  @Input() label = 'Loading...';
}
