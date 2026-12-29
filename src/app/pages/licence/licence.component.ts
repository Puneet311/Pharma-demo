import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { LicenceDialogComponent } from './licenceDialog.component';

export interface DrugLicenceRecord {
  formType: string;
  formDescription: string;
  licenceNumber: string;
  issueDate: string;
  validityDate: string;
  status: 'Active' | 'Under Renewal' | 'Suspended';
}

export interface PharmacyLicenceInfo {
  firmName: string;
  proprietorName: string;
  storeCategory: 'Retail Pharmacy' | 'Hospital / In-Patient Pharmacy';
  status: 'Active / Verified' | 'Under Review';
  licencingAuthority: string;
  premisesAddress: {
    shopNumber: string;
    buildingName: string;
    street: string;
    locality: string;
    landmark: string;
    city: string;
    district: string;
    state: string;
    pincode: string;
    fullAddress: string;
  };
  licences: DrugLicenceRecord[];
  certificatePdfUrl: string;
  lastAuditedDate: string;
}

@Component({
  selector: 'app-licence',
  imports: [
    RouterLink,
    MatCardModule,
    MatTableModule,
    MatIconModule,
    MatButtonModule,
    MatChipsModule,
    MatDialogModule,
  ],
  templateUrl: './licence.component.html',
  styleUrl: './licence.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LicenceComponent {
  private readonly dialog = inject(MatDialog);

  readonly displayedColumns: readonly string[] = [
    'formType',
    'licenceNumber',
    'issueDate',
    'validityDate',
    'status',
  ];

  // Mock data ready to be populated from Supabase tenant service
  readonly licenceInfo = signal<PharmacyLicenceInfo>({
    firmName: 'Shree Ram Medical Store',
    proprietorName: 'Dr. Ramesh Chandra Gupta',
    storeCategory: 'Retail Pharmacy',
    status: 'Active / Verified',
    licencingAuthority: 'Licensing Authority & Assistant Drugs Controller, Lucknow Region, UP FSDA',
    premisesAddress: {
      shopNumber: 'Shop No. 4',
      buildingName: 'Ground Floor, Anand Market Complex',
      street: 'Mahatma Gandhi Marg, Civil Lines',
      locality: 'Near District Hospital',
      landmark: 'Opposite Red Cross Gate',
      city: 'Lucknow',
      district: 'Lucknow',
      state: 'Uttar Pradesh',
      pincode: '226001',
      fullAddress:
        'Shop No. 4, Ground Floor, Anand Market Complex, Mahatma Gandhi Marg, Civil Lines, Near District Hospital, Lucknow, Uttar Pradesh - 226001',
    },
    licences: [
      { formType: 'Form 20', formDescription: 'Retail Allopathic (General)', licenceNumber: 'UP-LKO-20-123456', issueDate: '15/03/2021', validityDate: '14/03/2026', status: 'Active' },
      { formType: 'Form 21', formDescription: 'Retail Schedule C & C(1)', licenceNumber: 'UP-LKO-21-123457', issueDate: '15/03/2021', validityDate: '14/03/2026', status: 'Active' },
      { formType: 'Form 20B', formDescription: 'Wholesale Allopathic (Specified)', licenceNumber: 'UP-LKO-20B-789012', issueDate: '10/06/2022', validityDate: '09/06/2027', status: 'Active' },
      { formType: 'Form 21B', formDescription: 'Wholesale Schedule C/C(1)', licenceNumber: 'UP-LKO-21B-789013', issueDate: '10/06/2022', validityDate: '09/06/2027', status: 'Active' },
    ],
    certificatePdfUrl: '#',
    lastAuditedDate: '12/01/2025',
  });

  openPdfPreview(): void {
    this.dialog.open(LicenceDialogComponent, {
      data: {
        firmName: this.licenceInfo().firmName,
        certificatePdfUrl: this.licenceInfo().certificatePdfUrl,
      },
      width: '100%',
      maxWidth: '520px',
    });
  }
}