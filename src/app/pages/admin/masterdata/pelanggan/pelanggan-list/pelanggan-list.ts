import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnInit,
  TemplateRef,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { ToastrService } from 'ngx-toastr';
import { debounceTime } from 'rxjs';
import { PelangganService } from '../../../../../core/services/masterdata/pelanggan-service';
import { LocalStorageService } from '../../../../../core/services/local-storage-service';
import { RoleModulName } from '../../../../../core/enums/role-modul-name';
import { SearchResponse } from '../../../../../core/models/wrappers/search-response';
import { Pelanggan } from '../../../../../core/models/masterdata/pelanggan';
import { ColumnTable, Page } from '../../../../../shared/datatable/datatable.model';
import { SortDirection } from '../../../../../core/enums/sort-direction.enum';
import { RecordStatus } from '../../../../../core/enums/record-status';
import { PelangganSearchParams } from '../../../../../core/models/masterdata/pelanggan-search-params';
import { SearchBar } from '../../../../../shared/search-bar/search-bar';
import { Datatable } from '../../../../../shared/datatable/datatable';
import { StatusBadge } from '../../../../../shared/status-badge/status-badge';

@Component({
  selector: 'app-pelanggan-list',
  templateUrl: './pelanggan-list.html',
  styleUrl: './pelanggan-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ReactiveFormsModule,
    SearchBar,
    Datatable,
    RouterLink,
    StatusBadge
    // TODO: Add other standalone components/directives/pipes used in pelanggan.component.html
    // (e.g., datatable component, filter dropdowns, role directives, etc.)
  ],
})
export class PelangganList implements OnInit, AfterViewInit {
  // Dependencies injected via inject()
  readonly #fb = inject(NonNullableFormBuilder);
  private readonly pelangganService = inject(PelangganService);
  private readonly localStorage = inject(LocalStorageService);
  private readonly formBuilder = inject(FormBuilder);
  // private readonly ngbDialog = inject(NgbModal);
  private readonly toastr = inject(ToastrService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  // Template constants / enums
  // readonly selectMultipleFor = SelectMultipleFor;
  readonly columnModeDatatable = ColumnMode;
  readonly roleModulName = RoleModulName;

  // Signal-based ViewChild queries
  readonly kodeRow = viewChild.required<TemplateRef<any>>('kodeRow');
  readonly alamatRow = viewChild.required<TemplateRef<any>>('alamatRow');
  readonly statusRow = viewChild.required<TemplateRef<any>>('statusRow');
  readonly actionRow = viewChild.required<TemplateRef<any>>('actionRow');

  // Reactive state via Signals
  readonly pelanggan = signal<SearchResponse<Pelanggan>>(
    new SearchResponse<Pelanggan>()
  );
  readonly showFilter = signal(false);
  readonly filterPeriods = signal<any[]>([]);
  readonly paginationData = signal<Page>(new Page(0));
  readonly searchParamsState = signal<PelangganSearchParams>(
    new PelangganSearchParams()
  );

  // Derived filter count
  readonly countFilter = computed(() => {
    const params = this.searchParamsState();
    let count = 0;
    if ((params.filterGroupPelanggan?.length ?? 0) > 0) count++;
    if ((params.filterSales?.length ?? 0) > 0) count++;
    if ((params.filterTipePelanggan?.length ?? 0) > 0) count++;
    if (params.recordStatus === 'ActiveInActive') count++;
    return count;
  });

  // Strongly-typed reactive form
  readonly searchFilterForm = this.#fb.group({
    searchPelanggan: '',
    startDate: [null as any],
    endDate: [null as any],
    showInActive: [false],
  });

  get fC() {
    return this.searchFilterForm.controls;
  }

  // Mutable reference kept in sync with searchParamsState signal
  pelangganSearchParams = new PelangganSearchParams();

  readonly columnTable = computed(() => [
    {
      name: 'Kode',
      prop: 'kode',
      sortBy: 'kode',
      flexGrow: 1,
      cellTemplate: this.kodeRow(),
      searchable: true,
      orderable: false,
      resizeable: false,
      sortable: true,
      canAutoResize: true,
      search: { value: '', regex: false },
    },
    {
      name: 'Nama',
      prop: 'nama',
      sortBy: 'nama',
      flexGrow: 2,
      searchable: true,
      orderable: false,
      resizeable: false,
      sortable: true,
      canAutoResize: true,
      search: { value: '', regex: false },
    },
    {
      name: 'Grup Pelanggan',
      prop: 'groupPelanggan.nama',
      sortBy: 'grouppelanggan',
      flexGrow: 2,
      searchable: true,
      orderable: false,
      resizeable: false,
      sortable: true,
      canAutoResize: true,
      search: { value: '', regex: false },
    },
    {
      name: 'Tipe Pelanggan',
      prop: 'tipePelanggan.nama',
      sortBy: 'tipePelanggan',
      flexGrow: 2,
      searchable: true,
      orderable: false,
      resizeable: false,
      sortable: true,
      canAutoResize: true,
      search: { value: '', regex: false },
    },
    {
      name: 'Sales',
      prop: 'namaSales',
      sortBy: 'sales',
      flexGrow: 1,
      searchable: true,
      orderable: false,
      resizeable: false,
      sortable: true,
      canAutoResize: true,
      search: { value: '', regex: false },
    },
    {
      name: 'Alamat',
      prop: 'alamatLengkap',
      sortBy: '',
      flexGrow: 3,
      cellTemplate: this.alamatRow(),
      searchable: true,
      orderable: false,
      resizeable: false,
      sortable: false,
      canAutoResize: true,
      search: { value: '', regex: false },
    },
    {
      name: 'Status',
      prop: 'recordStatus',
      sortBy: 'recordstatus',
      flexGrow: 1,
      cellTemplate: this.statusRow(),
      searchable: true,
      orderable: false,
      resizeable: false,
      sortable: true,
      canAutoResize: true,
      headerClass: 'text-center',
      cellClass: 'text-center',
      search: { value: '', regex: false },
    },
    {
      name: 'Aksi',
      prop: 'pelangganId',
      sortBy: '',
      flexGrow: 1,
      cellTemplate: this.actionRow(),
      searchable: false,
      orderable: false,
      resizeable: false,
      sortable: false,
      canAutoResize: true,
      headerClass: 'text-center',
      cellClass: 'text-center',
      roles: [
        this.roleModulName.EditPelanggan,
        this.roleModulName.HapusPelanggan,
      ],
      search: { value: '', regex: false },
    },
  ]);

  ngOnInit(): void {
    this.pelangganSearchParams.sortBy = 'nama';

    const jsonSearch = this.localStorage.getItem('pelangganSearchParams');
    if (jsonSearch != null) {
      this.pelangganSearchParams = JSON.parse(
        jsonSearch
      ) as PelangganSearchParams;
      if (this.pelangganSearchParams.recordStatus === 'ActiveInActive') {
        this.fC.showInActive.setValue(true, { emitEvent: false });
      }
    }

    if (
      this.pelangganSearchParams.startDate != null &&
      this.pelangganSearchParams.endDate != null
    ) {
      this.filterPeriods.set([
        {
          startDate: this.pelangganSearchParams.startDate,
          endDate: this.pelangganSearchParams.endDate,
        },
      ]);

      this.fC.startDate.setValue(this.pelangganSearchParams.startDate);
      this.fC.endDate.setValue(this.pelangganSearchParams.endDate);
    }

    // Prevent double load on init
    this.fC.searchPelanggan.setValue(this.pelangganSearchParams.search ?? '', {
      emitEvent: false,
    });

    this.syncSearchParams();
  }

  ngAfterViewInit(): void {

    this.pelangganSearchParams.sortDir = SortDirection.Asc;
    this.getPelanggans();

    this.fC.searchPelanggan.valueChanges
      .pipe(debounceTime(700), takeUntilDestroyed(this.destroyRef))
      .subscribe((value) => {
        this.pelangganSearchParams.pageIndex = 0;
        this.pelangganSearchParams.search = value ?? '';
        this.getPelanggans();
      });

    this.fC.showInActive.valueChanges
      .pipe(debounceTime(700), takeUntilDestroyed(this.destroyRef))
      .subscribe((value) => {
        this.pelangganSearchParams.pageIndex = 0;
        this.pelangganSearchParams.recordStatus =
          value === true ? RecordStatus.ActiveInActive : RecordStatus.Active;
        this.getPelanggans();
      });
  }

  private syncSearchParams(): void {
    this.searchParamsState.set({ ...this.pelangganSearchParams });
  }

  getPelanggans(): void {
    this.syncSearchParams();
    this.localStorage.setItem(
      'pelangganSearchParams',
      JSON.stringify(this.pelangganSearchParams)
    );

    this.pelangganService
      .getPelanggans(this.pelangganSearchParams)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((result) => {
        if (result.succeeded) {
          this.pelanggan.set(result.data);
          this.paginationData.set(
            new Page(
              result.data.totalItem,
              result.data.pageSize,
              result.data.pageSize,
              result.data.currentPage
            )
          );
        }
      });
  }

  onSelectedPeriods(result: any): void {
    if (result != null) {
      this.pelangganSearchParams.pageIndex = 0;
      this.filterPeriods.set(result);

      this.pelangganSearchParams.startDate =
        result[result.length - 1]?.startDate ?? null;
      this.pelangganSearchParams.endDate =
        result[result.length - 1]?.endDate ?? null;

      this.fC.startDate.setValue(this.pelangganSearchParams.startDate);
      this.fC.endDate.setValue(this.pelangganSearchParams.endDate);

      this.getPelanggans();
    } else {
      this.pelangganSearchParams.startDate = null;
      this.pelangganSearchParams.endDate = null;
      this.syncSearchParams();
    }
  }

  onEntriesChange(val: number): void {
    this.pelangganSearchParams.pageSize = val;
    this.getPelanggans();
  }

  onPaginationChange(val: number): void {
    this.pelangganSearchParams.pageIndex = val;
    this.getPelanggans();
  }

  onSortColumn({ prop, dir }: { prop: string; dir: SortDirection }): void {
    this.pelangganSearchParams.pageIndex = 0;
    this.pelangganSearchParams.sortBy = prop;
    this.pelangganSearchParams.sortDir = dir;
    this.getPelanggans();
  }

  openEditPage(id: string): void {
    this.router.navigateByUrl(`admin/masterdata/pelanggan/edit/${id}`);
  }

  openDetail(pelangganId: string): void {
    this.router.navigateByUrl(
      `admin/masterdata/pelanggan/detail/${pelangganId}`
    );
  }

  // openConfirmationDeleteDialog(id: string): void {
  //   const item = this.pelanggan().items?.find(
  //     (i: { pelangganId: any }) => i.pelangganId === id
  //   );
  //   if (!item) return;

  //   const dialogRef = this.ngbDialog.open(V2DeleteDialogComponent, {
  //     size: 'md',
  //     centered: true,
  //   });

  //   dialogRef.componentInstance.data = {
  //     title: 'Hapus Pelanggan',
  //     question: 'Yakin ingin menghapus data ini?',
  //     content: [{ Name: item.kode, Value: item.nama }],
  //     ok: true,
  //     btnOn: 'Hapus',
  //     btnOff: 'Kembali',
  //   };

  //   dialogRef.closed
  //     .pipe(takeUntilDestroyed(this.destroyRef))
  //     .subscribe((result) => {
  //       if (result === true) {
  //         this.deletePelanggan(id);
  //       }
  //     });
  // }

  // deletePelanggan(id: string): void {
  //   this.pelangganService
  //     .deletePelanggan(id)
  //     .pipe(takeUntilDestroyed(this.destroyRef))
  //     .subscribe((response) => {
  //       if (response.succeeded) {
  //         this.getPelanggans();
  //         this.toastr.success(response.messages[0]);
  //       } else {
  //         this.toastr.error(response.messages[0]);
  //       }
  //     });
  // }

  // Filters
  // onSelectedSales(result: ValueDisplayFilter[] | null): void {
  //   if (result != null) {
  //     this.pelangganSearchParams.pageIndex = 0;
  //     this.pelangganSearchParams.filterSales = result as [ValueDisplayFilter];
  //     this.getPelanggans();
  //   } else {
  //     this.pelangganSearchParams.filterSales = null;
  //     this.syncSearchParams();
  //   }
  // }

  // onSelectedTipePelanggan(result: ValueDisplayFilter[] | null): void {
  //   if (result != null) {
  //     this.pelangganSearchParams.pageIndex = 0;
  //     this.pelangganSearchParams.filterTipePelanggan = result as [
  //       ValueDisplayFilter,
  //     ];
  //     this.getPelanggans();
  //   } else {
  //     this.pelangganSearchParams.filterTipePelanggan = null;
  //     this.syncSearchParams();
  //   }
  // }

  // onSelectedGroupPelanggan(result: ValueDisplayFilter[] | null): void {
  //   if (result != null) {
  //     this.pelangganSearchParams.pageIndex = 0;
  //     this.pelangganSearchParams.filterGroupPelanggan = result as [
  //       ValueDisplayFilter,
  //     ];
  //     this.getPelanggans();
  //   } else {
  //     this.pelangganSearchParams.filterGroupPelanggan = null;
  //     this.syncSearchParams();
  //   }
  // }

  clearFilter(): void {
    this.pelangganSearchParams.filterGroupPelanggan = null;
    this.pelangganSearchParams.filterSales = null;
    this.pelangganSearchParams.filterTipePelanggan = null;
    this.pelangganSearchParams.recordStatus = RecordStatus.Active;

    this.fC.showInActive.setValue(false);
    this.fC.startDate.setValue(null);
    this.fC.endDate.setValue(null);
    this.filterPeriods.set([]);
    this.syncSearchParams();
  }

  // downloadXlsx(): void {
  //   const dialogRef = this.ngbDialog.open(V2ConfirmDialogComponent, {
  //     size: 'md',
  //     centered: true,
  //   });

  //   dialogRef.componentInstance.data = {
  //     title: 'Download Data Pelanggan',
  //     question: `Yakin akan mendownload ${this.pelangganSearchParams.pageSize} data pelanggan ini?`,
  //     showConfirmButton: true,
  //     ok: true,
  //   };

  //   dialogRef.closed
  //     .pipe(takeUntilDestroyed(this.destroyRef))
  //     .subscribe((result) => {
  //       if (result === true) {
  //         this.pelangganService
  //           .getPelangganXlsx(this.pelangganSearchParams)
  //           .pipe(takeUntilDestroyed(this.destroyRef))
  //           .subscribe(async (res) => {
  //             if (res.succeeded === true) {
  //               await DownloadExcelFile(res, 'Pelanggan.xlsx');
  //             }
  //           });
  //       }
  //     });
  // }

  // showUploadDialog(): void {
  //   const dialogRef = this.ngbDialog.open(V2UploadDialogComponent, {
  //     size: 'md',
  //     centered: true,
  //     backdrop: 'static',
  //   });

  //   dialogRef.componentInstance.data = {
  //     title: 'Import Data',
  //     contentToSelect: [
  //       {
  //         Title: 'Pelanggan (.xlsx)',
  //         Content: 'Pilih untuk mengunggah dokumen dengan format excel',
  //         Format: 'default',
  //         Roles: [this.roleModulName.ImportPelanggan],
  //       },
  //     ],
  //   };

  //   dialogRef.closed
  //     .pipe(takeUntilDestroyed(this.destroyRef))
  //     .subscribe((result) => {
  //       const file: File | undefined = result?.file;
  //       if (!file) return;

  //       const maxFileKb = 1024 * 5; // 5MB
  //       const fileSizeKb = Math.round(file.size / 1024);

  //       if (fileSizeKb >= maxFileKb) {
  //         this.toastr.error('File tidak boleh lebih dari 5 MB');
  //         return;
  //       }

  //       const formData = new FormData();
  //       formData.append('file', file);

  //       this.pelangganService
  //         .importPelangganXlsx(formData)
  //         .pipe(takeUntilDestroyed(this.destroyRef))
  //         .subscribe({
  //           next: (response) => {
  //             if (response.succeeded) {
  //               this.toastr.success(response.messages[0]);
  //             } else {
  //               this.toastr.error(response.messages[0]);
  //             }
  //           },
  //           error: () => {
  //             this.toastr.error('Terjadi kesalahan saat mengupload file');
  //           },
  //         });
  //     });
  // }
}