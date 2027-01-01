export interface SearchSortFilterPaging {
    recordStatus: string;
    search: string;
    sortBy: string;
    sortDir: string;
    pageIndex: number;
    pageSize: number;
    isCount: boolean;
}