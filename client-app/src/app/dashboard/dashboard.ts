import {Component, OnInit, signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator } from '@angular/material/paginator';
import { AssetService } from '../asset-service';
import { CanvasJSAngularChartsModule } from '@canvasjs/angular-charts';
import { AssetViewDialog } from '../asset-view-dialog/asset-view-dialog';
@Component({
  selector: 'app-dashboard',
  imports: [ MatCardModule, MatIconModule, CanvasJSAngularChartsModule, MatPaginator, CommonModule, MatTableModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class DashboardPage implements OnInit{

  public totalAssets = signal(0);
  assignedAssets = signal(0);
  availableAssets = signal(0);
  maintenanceAssets = signal(0);
  upcomingWarranties = signal<any[]>([]);
  recentlyAssigned = signal<any[]>([]);
  totalvalue = signal(0);
  categories = signal(0); 
  labels = signal<any[]>([]);
  series = signal<any[]>([]);
  catarry = signal<any[]>([]);
  stats = signal<any[]>([]);
  series2 = signal<any[]>([]);
  totalRecent = signal(0);
  totalWarr = signal(0);
  page = signal(1);
  page2 = signal(1);
  isLoading = false;
  ngOnInit(): void {
      // setTimeout(() => {
      this.initForm();

    // });
            
  }
  colors = [
  "#22C55E",
  "#F59E0B",
  "#06B6D4",
  "#A855F7",
  "#EF4444",
];
  chartOptions = signal<any>({
              animationEnabled: true,
              height: 160,
              data: [{
              type: "doughnut",
              yValueFormatString: "#,###.##",
              indexLabel: "{name}",
              dataPoints:null,
              }	]
              
        });
  
  chartOptions2 = signal<any>({
              animationEnabled: true,
              height: 160,
              data: [{
              type: "doughnut",
              yValueFormatString: "#,###.##",
              indexLabel: "{name}",
              dataPoints:null,
              }	]
        });
          
  constructor(private assetService: AssetService, private dialog: MatDialog){}

  initForm(){
    const params: any = {
      page: (this.page())
    };
    this.isLoading = true;
    this.assetService.getStats().subscribe(res=>{
          this.totalAssets.set(res.total_assets) ;
          this.assignedAssets.set(res.assigned_assets);
          this.availableAssets.set(res.unassigned_assets);
          this.maintenanceAssets.set(res.under_maintenance);
          this.labels.set(res.catNames);
          this.totalvalue.set(res.totalvalue);
          // console.log(res.cat_Array);
          this.series.set(Object.values(res.cat_Array));
          this.categories.set(Object.keys(res.cat_Array).length);
          console.log(res.cat_Array);
          this.chartOptions.set({
            ...this.chartOptions(),
            // title: {text: "Assets By Category"},
              data : [{
              ...this.chartOptions().data[0],
              dataPoints: this.series().map((y, i) => ({
                          y,
                          name: this.labels()[i+1],
                          color: this.colors[i % this.colors.length]
                        }))
             }]
          });   
          this.chartOptions2.set({
            ...this.chartOptions(),
            // title: {text: "Assets By Status"},
              data : [{
              ...this.chartOptions().data[0],
              dataPoints: [
                {y:this.assignedAssets(), name: "Assigned", color:  "#F59E0B",},
                {y:this.availableAssets(), name: "Available", color: "#22C55E",},
                {y:this.maintenanceAssets(), name: "Under Maintenance", color: "#A855F7",}
              ]
             }]
          });   
          this.isLoading = false;     
    });
    const params2: any = {
      page: (this.page2())
    };
    this.assetService.getUpcomingAssets(params2).subscribe(res => {
      this.upcomingWarranties.set(res.data);
      this.totalWarr.set(res.total);
      console.log(this.upcomingWarranties());
    });
    
    this.assetService.getRecentlyAssignedAssets(params).subscribe(res => {
      this.recentlyAssigned.set(res.data);
      this.totalRecent.set(res.total);
    });
  }
  viewAsset(view_Asset:any){
    this.dialog.open(AssetViewDialog, {data: view_Asset, height: '350px', width: '350px'});
  }
  returnAsset(asset_id: any){
    this.assetService.returnAsset(asset_id).subscribe(()=>{
      this.initForm();
    });
  }
  onPageChange(event: any) {
    this.page.set(event.pageIndex + 1);
    this.initForm();
  }
  onPageChange2(event: any) {
    this.page2.set(event.pageIndex + 1);
    this.initForm();
  }
}