import {
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  OnInit,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatChipsModule } from '@angular/material/chips';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatCardModule } from '@angular/material/card';

export type StockStatus = 'In Stock' | 'Low Stock' | 'Out of Stock';

export interface MedicineStockItem {
  id: string;
  brandName: string;
  genericName: string;
  manufacturer: string;
  packSize: string;
  status: StockStatus;
  mrp?: number;
  ptr?: number;
  ptc?: number;
}

interface FilterPayload {
  searchQuery: string;
  status: string;
  manufacturer: string;
}

@Component({
  selector: 'app-stock',
  imports: [
    RouterLink,
    CurrencyPipe,
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    MatFormFieldModule,
    MatInputModule,
    MatChipsModule,
    MatSelectModule,
    MatIconModule,
    MatButtonModule,
    MatSlideToggleModule,
    MatCardModule,
  ],
  templateUrl: './stock.component.html',
  styleUrl: './stock.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StockComponent implements OnInit, AfterViewInit {
  private readonly http = inject(HttpClient);
  private readonly cdr = inject(ChangeDetectorRef);

  readonly lastUpdated = signal('28/02/2025, 09:30 AM');
  readonly isHospitalPharmacy = signal(false);

  readonly searchQuery = signal('');
  readonly selectedStatus = signal<string>('All');
  readonly selectedManufacturer = signal<string>('All');

  readonly statusFilterOptions: readonly string[] = [
    'All',
    'In Stock',
    'Low Stock',
    'Out of Stock',
  ];

  manufacturers: string[] = ['All'];

  readonly dataSource = new MatTableDataSource<MedicineStockItem>([]);
  readonly filteredCount = signal(0);
  readonly totalCount = signal(0);

  readonly sort = viewChild(MatSort);
  readonly paginator = viewChild(MatPaginator);

  readonly displayedColumns = computed(() => {
    const baseColumns = ['brandName', 'genericName', 'manufacturer', 'packSize', 'status'];
    return this.isHospitalPharmacy()
      ? [...baseColumns, 'mrp', 'ptr', 'ptc']
      : baseColumns;
  });

  constructor() {
    this.dataSource.filterPredicate = (data: MedicineStockItem, filterString: string): boolean => {
      if (!filterString) {
        return true;
      }

      try {
        const criteria: FilterPayload = JSON.parse(filterString);
        const normalizedQuery = criteria.searchQuery.toLowerCase().trim();

        const matchesSearch =
          !normalizedQuery ||
          data.brandName.toLowerCase().includes(normalizedQuery) ||
          data.genericName.toLowerCase().includes(normalizedQuery) ||
          data.manufacturer.toLowerCase().includes(normalizedQuery);

        const matchesStatus =
          criteria.status === 'All' || data.status === criteria.status;

        const matchesManufacturer =
          criteria.manufacturer === 'All' || data.manufacturer === criteria.manufacturer;

        return matchesSearch && matchesStatus && matchesManufacturer;
      } catch {
        return true;
      }
    };
  }

  ngOnInit(): void {
    this.http.get<MedicineStockItem[]>('stock.json').subscribe({
      next: (items) => {
        this.dataSource.data = items;
        this.totalCount.set(items.length);
        this.manufacturers = [
          'All',
          ...Array.from(new Set(items.map((item) => item.manufacturer))).sort(),
        ];
        this.applyCombinedFilter();
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Failed to load stock data:', error);
      },
    });
  }

  ngAfterViewInit(): void {
    const sortInstance = this.sort();
    const paginatorInstance = this.paginator();

    if (sortInstance) {
      this.dataSource.sort = sortInstance;
    }
    if (paginatorInstance) {
      this.dataSource.paginator = paginatorInstance;
    }
  }

  onSearchInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchQuery.set(value);
    this.applyCombinedFilter();
  }

  clearSearch(): void {
    this.searchQuery.set('');
    this.applyCombinedFilter();
  }

  onStatusChange(status: string): void {
    this.selectedStatus.set(status);
    this.applyCombinedFilter();
  }

  onManufacturerChange(manufacturer: string): void {
    this.selectedManufacturer.set(manufacturer);
    this.applyCombinedFilter();
  }

  toggleHospitalView(checked: boolean): void {
    this.isHospitalPharmacy.set(checked);
  }

  resetAllFilters(): void {
    this.searchQuery.set('');
    this.selectedStatus.set('All');
    this.selectedManufacturer.set('All');
    this.applyCombinedFilter();
  }

  private applyCombinedFilter(): void {
    const payload: FilterPayload = {
      searchQuery: this.searchQuery(),
      status: this.selectedStatus(),
      manufacturer: this.selectedManufacturer(),
    };

    this.dataSource.filter = JSON.stringify(payload);
    this.filteredCount.set(this.dataSource.filteredData.length);

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }
}