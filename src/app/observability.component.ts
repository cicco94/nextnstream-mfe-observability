import { Component } from '@angular/core';
import { NnsCardComponent, NnsEyebrowComponent, NnsGridComponent } from '@cicco94/nextnstream-ui';
import { MONITORED_PRODUCTS } from './observability';

/** Main page of the observability micro-frontend: what is monitored and the links to the live dashboards. */
@Component({
  selector: 'ob-observability',
  // card, label and grid styles come from the shared design library
  imports: [NnsGridComponent, NnsCardComponent, NnsEyebrowComponent],
  templateUrl: './observability.component.html',
  styleUrl: './observability.component.css',
})
export class ObservabilityComponent {
  readonly products = MONITORED_PRODUCTS;
}
