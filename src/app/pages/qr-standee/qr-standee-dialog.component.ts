import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  inject,
  signal,
} from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import QRCode from 'qrcode';

export interface QrStandeeData {
  storeName: string;
  storeCategory: string;
  websiteUrl: string;
  licenceNumber?: string;
}

@Component({
  selector: 'app-qr-standee-dialog',
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './qr-standee-dialog.component.html',
  styleUrl: './qr-standee-dialog.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QrStandeeDialogComponent implements OnInit {
  readonly data = inject<QrStandeeData>(MAT_DIALOG_DATA);
  readonly dialogRef = inject(MatDialogRef<QrStandeeDialogComponent>);

  readonly qrCodeDataUrl = signal<string | null>(null);
  readonly isGenerating = signal<boolean>(true);
  readonly generationError = signal<string | null>(null);

  async ngOnInit(): Promise<void> {
    try {
      const targetUrl = this.data.websiteUrl || window.location.origin;
      const dataUrl = await QRCode.toDataURL(targetUrl, {
        width: 320,
        margin: 2,
        color: {
          dark: '#0f172a',
          light: '#ffffff',
        },
      });
      this.qrCodeDataUrl.set(dataUrl);
    } catch {
      this.generationError.set('Unable to generate QR code. Please try again.');
    } finally {
      this.isGenerating.set(false);
    }
  }

  printStandee(): void {
    const printElement = document.getElementById('printable-standee');
    if (!printElement) {
      window.print();
      return;
    }

    const iframe = document.createElement('iframe');
    iframe.setAttribute('aria-hidden', 'true');
    iframe.style.position = 'fixed';
    iframe.style.left = '-9999px';
    iframe.style.top = '-9999px';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    document.body.appendChild(iframe);

    const contentWin = iframe.contentWindow;
    const doc = contentWin?.document;
    if (!contentWin || !doc) {
      window.print();
      iframe.remove();
      return;
    }

    const styles = Array.from(
      document.querySelectorAll('link[rel="stylesheet"], style')
    )
      .map((style) => style.outerHTML)
      .join('\n');

    doc.open();
    doc.write(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="utf-8">
        <title>${this.data.storeName} - QR Standee</title>
        ${styles}
        <style>
          @page {
            size: auto;
            margin: 12mm;
          }
          body {
            background-color: #ffffff !important;
            margin: 0;
            padding: 16px;
            display: flex;
            justify-content: center;
            align-items: center;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          #printable-standee {
            max-width: 440px !important;
            width: 100% !important;
            box-shadow: none !important;
            border: 2px solid #115e59 !important;
            border-radius: 1rem !important;
            margin: 0 auto !important;
            break-inside: avoid !important;
            page-break-inside: avoid !important;
          }
        </style>
      </head>
      <body>
        ${printElement.outerHTML}
      </body>
      </html>
    `);
    doc.close();

    setTimeout(() => {
      contentWin.focus();
      contentWin.print();
      setTimeout(() => {
        iframe.remove();
      }, 1000);
    }, 250);
  }

  downloadQrImage(): void {
    const dataUrl = this.qrCodeDataUrl();
    if (!dataUrl) return;

    const cleanSlug = (this.data.storeName || 'pharmacy')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-');
    const anchor = document.createElement('a');
    anchor.href = dataUrl;
    anchor.download = `${cleanSlug}-qr-code.png`;
    anchor.click();
  }
}