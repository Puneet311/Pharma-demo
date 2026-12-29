import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  computed,
  signal,
  viewChild,
} from '@angular/core';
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

const MOCK_STOCK_ITEMS: MedicineStockItem[] = [
  {
    id: 'med-01',
    brandName: 'Dolo 650',
    genericName: 'Paracetamol (650mg)',
    manufacturer: 'Micro Labs',
    packSize: 'Strip of 15 Tablets',
    status: 'In Stock',
    mrp: 33.6,
    ptr: 24.19,
    ptc: 30.24,
  },
  {
    id: 'med-02',
    brandName: 'Augmentin 625 Duo',
    genericName: 'Amoxicillin (500mg) + Clavulanic Acid (125mg)',
    manufacturer: 'GSK',
    packSize: 'Strip of 10 Tablets',
    status: 'In Stock',
    mrp: 223.4,
    ptr: 160.85,
    ptc: 201.06,
  },
  {
    id: 'med-03',
    brandName: 'Pan 40',
    genericName: 'Pantoprazole (40mg)',
    manufacturer: 'Alkem Laboratories',
    packSize: 'Strip of 15 Tablets',
    status: 'In Stock',
    mrp: 162.0,
    ptr: 116.64,
    ptc: 145.8,
  },
  {
    id: 'med-04',
    brandName: 'Azithral 500',
    genericName: 'Azithromycin (500mg)',
    manufacturer: 'Alembic Pharmaceuticals',
    packSize: 'Strip of 5 Tablets',
    status: 'Low Stock',
    mrp: 132.5,
    ptr: 95.4,
    ptc: 119.25,
  },
  {
    id: 'med-05',
    brandName: 'Montair-LC',
    genericName: 'Levocetirizine (5mg) + Montelukast (10mg)',
    manufacturer: 'Cipla',
    packSize: 'Strip of 10 Tablets',
    status: 'In Stock',
    mrp: 215.0,
    ptr: 154.8,
    ptc: 193.5,
  },
  {
    id: 'med-06',
    brandName: 'Telma 40',
    genericName: 'Telmisartan (40mg)',
    manufacturer: 'Glenmark Pharmaceuticals',
    packSize: 'Strip of 30 Tablets',
    status: 'In Stock',
    mrp: 270.0,
    ptr: 194.4,
    ptc: 243.0,
  },
  {
    id: 'med-07',
    brandName: 'Glycomet-GP 2',
    genericName: 'Glimepiride (2mg) + Metformin (500mg)',
    manufacturer: 'USV Private Ltd',
    packSize: 'Strip of 15 Tablets',
    status: 'In Stock',
    mrp: 145.0,
    ptr: 104.4,
    ptc: 130.5,
  },
  {
    id: 'med-08',
    brandName: 'Shelcal 500',
    genericName: 'Calcium (500mg) + Vitamin D3 (250 IU)',
    manufacturer: 'Torrent Pharmaceuticals',
    packSize: 'Strip of 15 Tablets',
    status: 'In Stock',
    mrp: 131.0,
    ptr: 94.32,
    ptc: 117.9,
  },
  {
    id: 'med-09',
    brandName: 'Becosules Z',
    genericName: 'B-Complex Forte with Vitamin C & Zinc',
    manufacturer: 'Pfizer',
    packSize: 'Strip of 20 Capsules',
    status: 'Low Stock',
    mrp: 53.8,
    ptr: 38.74,
    ptc: 48.42,
  },
  {
    id: 'med-10',
    brandName: 'Ascoril D Plus',
    genericName: 'Dextromethorphan + Chlorpheniramine + Phenylephrine',
    manufacturer: 'Glenmark Pharmaceuticals',
    packSize: 'Bottle of 100 ml',
    status: 'In Stock',
    mrp: 129.0,
    ptr: 92.88,
    ptc: 116.1,
  },
  {
    id: 'med-11',
    brandName: 'Allegra 120mg',
    genericName: 'Fexofenadine Hydrochloride (120mg)',
    manufacturer: 'Sanofi India',
    packSize: 'Strip of 10 Tablets',
    status: 'Out of Stock',
    mrp: 218.0,
    ptr: 156.96,
    ptc: 196.2,
  },
  {
    id: 'med-12',
    brandName: 'Combiflam',
    genericName: 'Ibuprofen (400mg) + Paracetamol (325mg)',
    manufacturer: 'Sanofi India',
    packSize: 'Strip of 20 Tablets',
    status: 'In Stock',
    mrp: 47.5,
    ptr: 34.2,
    ptc: 42.75,
  },
  {
    id: 'med-13',
    brandName: 'Ciplox 500',
    genericName: 'Ciprofloxacin (500mg)',
    manufacturer: 'Cipla',
    packSize: 'Strip of 10 Tablets',
    status: 'In Stock',
    mrp: 44.5,
    ptr: 32.04,
    ptc: 40.05,
  },
  {
    id: 'med-14',
    brandName: 'Foracort 200 Inhaler',
    genericName: 'Budesonide (200mcg) + Formoterol (6mcg)',
    manufacturer: 'Cipla',
    packSize: '120 Metered Doses',
    status: 'Low Stock',
    mrp: 560.0,
    ptr: 403.2,
    ptc: 504.0,
  },
  {
    id: 'med-15',
    brandName: 'Rosuvas 10',
    genericName: 'Rosuvastatin (10mg)',
    manufacturer: 'Sun Pharma',
    packSize: 'Strip of 15 Tablets',
    status: 'In Stock',
    mrp: 248.0,
    ptr: 178.56,
    ptc: 223.2,
  },
  {
    id: 'med-16',
    brandName: 'Volini Pain Relief Gel',
    genericName: 'Diclofenac + Linseed Oil + Methyl Salicylate',
    manufacturer: 'Sun Pharma',
    packSize: 'Tube of 50g',
    status: 'In Stock',
    mrp: 165.0,
    ptr: 118.8,
    ptc: 148.5,
  },
  {
    id: 'med-17',
    brandName: 'Ecosprin 75',
    genericName: 'Aspirin (75mg)',
    manufacturer: 'USV Private Ltd',
    packSize: 'Strip of 14 Tablets',
    status: 'In Stock',
    mrp: 6.2,
    ptr: 4.46,
    ptc: 5.58,
  },
  {
    id: 'med-18',
    brandName: 'Rantac 150',
    genericName: 'Ranitidine (150mg)',
    manufacturer: 'JB Chemicals',
    packSize: 'Strip of 30 Tablets',
    status: 'Out of Stock',
    mrp: 42.0,
    ptr: 30.24,
    ptc: 37.8,
  },
];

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
export class StockComponent implements AfterViewInit {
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

  readonly manufacturers: readonly string[] = [
    'All',
    ...Array.from(new Set(MOCK_STOCK_ITEMS.map((item) => item.manufacturer))).sort(),
  ];

  readonly dataSource = new MatTableDataSource<MedicineStockItem>(MOCK_STOCK_ITEMS);
  readonly filteredCount = signal(MOCK_STOCK_ITEMS.length);
  readonly totalCount = signal(MOCK_STOCK_ITEMS.length);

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