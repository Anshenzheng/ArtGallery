import { Component, Input } from '@angular/core';
import { Artwork } from '../../models/artwork';

@Component({
  selector: 'app-artwork-card',
  templateUrl: './artwork-card.component.html',
  styleUrls: ['./artwork-card.component.scss']
})
export class ArtworkCardComponent {
  @Input() artwork!: Artwork;
  @Input() size: 'normal' | 'large' = 'normal';
}
