import { RecordStatus } from "../../enums/record-status";
import { SortDirection } from "../../enums/sort-direction.enum";
import { SearchSortFilterPaging } from "../filters/search-sort-filter-paging";
import { ValueDisplayFilter } from "../filters/value-display-filter";

export class PelangganSearchParams implements SearchSortFilterPaging {
    recordStatus = RecordStatus.Active;
    search = '';
    sortBy = 'nama';
    sortDir: string = SortDirection.Asc;
    startDate: Date | null;
    endDate: Date | null;
    pageIndex = 0;
    pageSize = 10;
    isCount = true;
    isValueDisplay = false;
    filterSales: [ValueDisplayFilter] | null;
    filterGroupPelanggan: [ValueDisplayFilter] | null;
    filterTipePelanggan: [ValueDisplayFilter] | null;
}