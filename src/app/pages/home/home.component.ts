import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatRippleModule } from '@angular/material/core';
import { QrStandeeDialogComponent } from '../qr-standee/qr-standee-dialog.component';

export interface PharmacyProfile {
  storeName: string;
  storeCategory: 'Retail Pharmacy' | 'Hospital / In-Patient Pharmacy';
  operatingHours: string;
  stockLastUpdated: string;
  licenceStatus: 'Active / Valid' | 'Expired' | 'Suspended';
  fullAddress: string;
  phoneNumber: string;
  primaryThemeColor: string;
  whatsappNumber: string;
  storeTimings: string;
  weeklyOff: string;
  isOpen24x7: boolean;
  googleMapsDirectionsUrl: string;
}

interface QuickNavCard {
  title: string;
  subtitle: string;
  icon: string;
  route: string;
  ariaLabel: string;
}

@Component({
  selector: 'app-home',
  imports: [
    RouterLink,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatChipsModule,
    MatDialogModule,
    MatRippleModule
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
  private readonly dialog = inject(MatDialog);

  // Mock profile ready to be replaced by Supabase / Tenant data
  readonly profile = signal<PharmacyProfile>({
    storeName: 'Shree Ram Medical Store',
    storeCategory: 'Retail Pharmacy',
    operatingHours: 'Open Daily: 8:00 AM – 10:00 PM',
    stockLastUpdated: '24/02/2025',
    licenceStatus: 'Active / Valid',
    fullAddress: 'Shop No. 4, Ground Floor, Civil Lines, Near District Hospital, Lucknow, Uttar Pradesh - 226001',
    phoneNumber: '+91 98765 43210',
    primaryThemeColor: 'teal',
    whatsappNumber: '919876543210',
    storeTimings: 'Mon – Sun: 8:00 AM – 10:00 PM',
    weeklyOff: 'Open All Days',
    isOpen24x7: false,
    googleMapsDirectionsUrl: 'https://maps.google.com/?q=Civil+Lines+Lucknow+Uttar+Pradesh',
  });

  openQrStandeeDialog(): void {
    this.dialog.open(QrStandeeDialogComponent, {
      width: '640px',
      maxWidth: '95vw',
      data: {
        storeName: this.profile().storeName,
        storeCategory: this.profile().storeCategory,
        websiteUrl: typeof window !== 'undefined' ? window.location.origin : 'https://fsda.up.gov.in',
        licenceNumber: 'UP/LKO/2022/20B-21B/04821',
      },
      autoFocus: false,
    });
  }

  readonly quickNavCards: readonly QuickNavCard[] = [
    {
      title: 'Drug Licence',
      subtitle: 'View Form 20/21 licence details & validity',
      icon: 'badge',
      route: '/licence',
      ariaLabel: 'View Drug Licence Form 20 and 21 details and validity',
    },
    {
      title: 'Pharmacist Details',
      subtitle: 'View registered pharmacist & UPPC number',
      icon: 'medical_services',
      route: '/pharmacist',
      ariaLabel: 'View Registered Pharmacist information and UPPC registration number',
    },
    {
      title: 'Medicine Stock',
      subtitle: 'Search weekly available medicines',
      icon: 'inventory_2',
      route: '/stock',
      ariaLabel: 'Search weekly available medicine stock inventory',
    },
  ];
}