import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';

export interface PharmacistRecord {
  id: string;
  fullName: string;
  registrationNumber: string;
  photoUrl: string;
  qualification: string;
  registrationStatus: 'Active' | 'Renewal Pending' | 'Expired';
  validUntil: string;
  shiftLabel?: string;
  isPrimary: boolean;
}

@Component({
  selector: 'app-pharmacist',
  imports: [
    RouterLink,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatChipsModule,
  ],
  templateUrl: './pharmacist.component.html',
  styleUrl: './pharmacist.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PharmacistComponent {
  // Tracks image load failures to gracefully render a fallback avatar
  readonly failedPhotoIds = signal<Set<string>>(new Set());

  // Mock data ready to be loaded via Supabase tenant service
  readonly pharmacists = signal<PharmacistRecord[]>([
    {
      id: 'ph-01',
      fullName: 'Shri Amit Kumar Verma',
      registrationNumber: 'UPPC-104582',
      photoUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=480',
      qualification: 'B.Pharm (Bachelor of Pharmacy)',
      registrationStatus: 'Active',
      validUntil: '31/12/2027',
      shiftLabel: 'Morning / Day Shift: 8:00 AM – 4:00 PM',
      isPrimary: true,
    },
    {
      id: 'ph-02',
      fullName: 'Ms. Priya Srivastava',
      registrationNumber: 'UPPC-128941',
      photoUrl: 'https://images.unsplash.com/photo-1594824813580-1a74288b6883?auto=format&fit=crop&q=80&w=480',
      qualification: 'D.Pharm (Diploma in Pharmacy)',
      registrationStatus: 'Active',
      validUntil: '14/08/2026',
      shiftLabel: 'Evening / Night Shift: 4:00 PM – 10:00 PM',
      isPrimary: false,
    },
  ]);

  onPhotoError(id: string): void {
    this.failedPhotoIds.update((current) => {
      const updated = new Set(current);
      updated.add(id);
      return updated;
    });
  }

  getInitials(name: string): string {
    return name
      .split(' ')
      .filter((part) => !['Shri', 'Dr.', 'Ms.', 'Mr.', 'Smt.'].includes(part))
      .map((part) => part[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  }
}