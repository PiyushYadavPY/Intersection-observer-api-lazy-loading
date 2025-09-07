import { Component, Input, AfterViewInit, ViewChild, ElementRef, Inject, PLATFORM_ID } from '@angular/core';
import { ColDef, ModuleRegistry, AllCommunityModule  } from 'ag-grid-community';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { AgGridModule } from 'ag-grid-angular';
import { containerGroups } from '../../../data/container-group-data';
import 'ag-grid-community/styles/ag-theme-quartz.css';

ModuleRegistry.registerModules([AllCommunityModule]);

@Component({
  selector: 'app-inner-two',
  standalone: true,
  imports: [CommonModule, AgGridModule],
  templateUrl: './inner-two.component.html',
  styleUrl: './inner-two.component.css',
})
export class InnerTwoComponent implements AfterViewInit {
  @Input() groupId: number | undefined;
@ViewChild('gridObserver', { static: false }) gridObserverRef!: ElementRef;

constructor(@Inject(PLATFORM_ID) private platformId: Object){}
  gridDataList: {
    rowData: any[];
    colDefs: ColDef[];
    apiUrl: string;
  }[] = [];
  pagination = true;
  paginationPageSize = 20;
  paginationPageSizeSelector = [10, 20];
  defaultColDef: ColDef = {
    flex: 1,
    filter: true,
    editable: true,
  };
  hasLoaded = false;
  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    if (!this.gridObserverRef) return;

    const observer = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (entry.isIntersecting && !this.hasLoaded) {
        this.hasLoaded = true;
        this.loadData();
      }
    }, {
      threshold: 0.1
    });

    observer.observe(this.gridObserverRef.nativeElement);
    console.log(observer);
  }

  loadData(){
  const group = containerGroups.find((group) => group.id === this.groupId);
    if (!group?.agGridApis || group.agGridApis?.length === 0) return;
    group.agGridApis.forEach((url) => {
      fetch(url)
        .then((res) => res.json())
        .then((data: any[]) => {
          const colDefs = this.generateColDefs(data);
          
          this.gridDataList = [...this.gridDataList, {
            rowData: data,
            colDefs: colDefs,
            apiUrl: url,
          }];

        });
    });
  }

  generateColDefs(data: any[]): ColDef[] {
    if (!data) return [];
    let d: any;
    const firstRow = Array.isArray(data) ? data[0] : data;
    const columns: ColDef[] = [];

    for (const key in firstRow) {
      const value = firstRow[key];

      if (typeof value !== 'object' || value === null) {
        columns.push({
          field: key,
          headerName: key.toUpperCase(),
        });
      }
    }
    if (columns.length === 0) {
    columns.push({ field: 'id', headerName: 'ID' });
  }

    return columns;
  }
}
