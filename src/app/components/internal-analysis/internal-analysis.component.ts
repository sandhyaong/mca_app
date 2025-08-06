import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { FooterComponent } from '../footer/footer.component';
import { RouterModule } from '@angular/router';
import { UserServices } from '../../services/user.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-internal-analysis',
  imports: [HeaderComponent, SidebarComponent, FooterComponent, RouterModule, CommonModule],
  templateUrl: './internal-analysis.component.html',
  styleUrl: './internal-analysis.component.css'
})
export class InternalAnalysisComponent implements OnInit {

  showMore = false;
  migrationData: any;
  plainText: any

  constructor(private service: UserServices) {

  }

  ngOnInit(): void {
    this.getAllClientData()
  }

  getAllClientData() {
    this.service.getClientData().subscribe({
      next: (response) => {
        console.log(response.client_data)
        this.migrationData = response.client_data
      },
      error: (error) => {
        console.log(error)
      }
    })
  }

  objectKeys(obj: any): string[] {
    return Object.keys(obj);
  }

  isObject(value: any): boolean {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
  }

  isArray(value: any): boolean {
    return Array.isArray(value);
  }

  toggleShowMore() {
    this.showMore = !this.showMore;
  }

  formate(data:any){
    this.plainText = this.convertJsonToPlainText(data);
  }

  convertJsonToPlainText(obj: any, indent = ''): string {
    let result = '';

    if (Array.isArray(obj)) {
      obj.forEach((item, index) => {
        result += `${indent}${index + 1}. ${this.convertJsonToPlainText(item, indent + '   ')}\n`;
      });
    } else if (typeof obj === 'object' && obj !== null) {
      for (const [key, value] of Object.entries(obj)) {
        if (typeof value === 'object') {
          result += `${indent}${this.formatKey(key)}:\n${this.convertJsonToPlainText(value, indent + '   ')}`;
        } else {
          result += `${indent}${this.formatKey(key)}: ${value}\n`;
        }
      }
    } else {
      result += `${indent}${obj}\n`;
    }

    return result;
  }

  formatKey(key: string): string {
    return key.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  }
}
