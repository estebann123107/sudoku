import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-how-to-play',
  templateUrl: './how-to-play.html',
  styleUrl: './how-to-play.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HowToPlay {
  protected readonly rowGrid = [
    5, 3, 4, null, 7, null, null, null, null,
  ];

  protected readonly columnGrid = [
    5, null, null,
    6, null, null,
    null, null, null,
  ];

  protected readonly boxGrid = [
    5, 3, null,
    6, null, 2,
    null, 9, null,
  ];

  protected readonly highlightRow = new Set([0, 1, 2, 3, 4, 5, 6, 7, 8]);
  protected readonly highlightColumn = new Set([0, 3, 6]);
  protected readonly highlightBox = new Set([0, 1, 2, 3, 4, 5, 6, 7, 8]);
}
