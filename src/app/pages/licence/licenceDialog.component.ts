import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

export interface LicenceDialogData {
  firmName: string;
  certificatePdfUrl: string;
}

@Component({
  selector: 'app-licence-dialog',
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: './licenceDialog.component.html',
  styleUrl: './licenceDialog.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LicenceDialogComponent {
  readonly data = inject<LicenceDialogData>(MAT_DIALOG_DATA);
}