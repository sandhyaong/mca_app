import { Component, OnInit } from '@angular/core';
import { NewsService } from '../../services/news.service';
import { HeaderComponent } from '../header/header.component';
import { FooterComponent } from '../footer/footer.component';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { Role } from '../../enum.role';
import { AuthService } from '../../services/auth.service';

interface Articleimmi {
  title: string;
  date: string;
  content: string;
  summary: string;
  image: string;
  link: string;
}

@Component({
  selector: 'app-sbsarticle',
  standalone: true,
  imports: [HeaderComponent, FooterComponent, RouterModule, SidebarComponent, CommonModule, FormsModule, NgxPaginationModule],
  templateUrl: './sbsarticle.component.html',
  styleUrl: './sbsarticle.component.css'
})
export class SbsarticleComponent implements OnInit {
  // Pagination properties
  immigrationPage: number = 1;
  itemsPerPage: number = 12; // Show 10 articles per page
  loading: boolean = false;
  immigrationArticles: Articleimmi[] = [];
  Role = Role;
  role: Role | null = null;

  constructor(private newsService: NewsService, private router: Router, private authService : AuthService) { }

  ngOnInit() {
    this.role = this.authService.getRole();
    this.fetchImmigrationArticles();
  }

  fetchImmigrationArticles(page: number = 1, append: boolean = false) {
    this.loading = true;
    this.newsService.getImmigrationArticles(page).subscribe({
      next: (articles) => {
        const formattedArticles = articles.map(article => ({
          ...article,
          date: this.convertToISODate(article.date)
        }));

        if (append) {
          // Append only unique articles (avoid duplicates)
          const newArticles = formattedArticles.filter(
            newArticle => !this.immigrationArticles.some(existing => existing.link === newArticle.link)
          );
          this.immigrationArticles = [...this.immigrationArticles, ...newArticles];
        } else {
          // Reset articles when loading a specific page
          this.immigrationArticles = formattedArticles;
        }

        this.loading = false;
      },
      error: (error) => {
        console.error('Error fetching immigration articles:', error);
        this.loading = false;
      }
    });
  }
  // Track the highest page loaded
  highestLoadedPage: number = 1;

  loadMoreArticles() {
    this.highestLoadedPage++; // Increment to fetch the next page
    this.fetchImmigrationArticles(this.highestLoadedPage, true);
  }




  // Function to convert the custom date format to a valid Date object
  private convertToISODate(dateStr: string): string {
    const months: { [key: string]: number } = {
      January: 0, February: 1, March: 2, April: 3, May: 4, June: 5,
      July: 6, August: 7, September: 8, October: 9, November: 10, December: 11
    };

    const regex = /^(\d{1,2}) (\w+) (\d{4}) (\d{1,2}):(\d{2})(am|pm)$/i;
    const match = dateStr.match(regex);

    if (!match) return ''; // Return empty string if the format is incorrect

    let [, day, month, year, hour, minute, period] = match;
    let hours = parseInt(hour, 10);
    if (period.toLowerCase() === 'pm' && hours !== 12) hours += 12;
    if (period.toLowerCase() === 'am' && hours === 12) hours = 0;

    const parsedDate = new Date(parseInt(year, 10), months[month], parseInt(day, 10), hours, parseInt(minute, 10));

    return isNaN(parsedDate.getTime()) ? '' : parsedDate.toISOString();
  }





  // Function to calculate total pages
  getPageCount(): number {
    return Math.ceil(this.immigrationArticles.length / this.itemsPerPage);
  }

  // Generate page numbers array
  getPageNumbers(): number[] {
    return Array.from({ length: this.getPageCount() }, (_, i) => i + 1);
  }

  // Handle pagination navigation
  changePage(newPage: number) {
    if (newPage < 1 || newPage > this.getPageCount()) {
      return;
    }

    this.immigrationPage = newPage;

    // Only reset if we're not just switching pages
    if (this.immigrationArticles.length === 0 || newPage < this.highestLoadedPage) {
      this.fetchImmigrationArticles(newPage, false);
    }
  }

  redirectGenratePost(article: any) {
    this.router.navigateByUrl('/generate-post', { state: { article: article } });
  }

  isAuthorized(allowedRoles: Role[]): boolean {
    return this.authService.isAuthorized(allowedRoles);
  }

}
