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

interface Article {
  id: number;
  title: string;
  date: string;
  content: string;
  summary: string;
  image_url: string;
  category: string;
  source: string;
  article_url: string;
}
@Component({
  selector: 'app-ahaarticle',
  imports: [HeaderComponent, FooterComponent, RouterModule, SidebarComponent, CommonModule, FormsModule, NgxPaginationModule],
  templateUrl: './ahaarticle.component.html',
  styleUrl: './ahaarticle.component.css'
})
export class AhaarticleComponent implements OnInit {
  // Pagination properties
  immigrationPage: number = 1;
  skilledMigrationPage: number = 1;
  notificationsPage: number = 1;
  itemsPerPage: number = 10; // Show 10 articles per page
  loading: boolean = false; // Add loading state
  years: number[] = [];
  selectedYear: number = new Date().getFullYear();
  articles: Article[] = [];
  immigrationArticles: Article[] = [];
  skilledMigrationArticles: Article[] = [];
  notificationsArticles: Article[] = [];
  Role = Role;
  role: Role | null = null;

  constructor(private newsService: NewsService, private router: Router, private authService: AuthService) { }

  ngOnInit() {
    this.role = this.authService.getRole();
    // Populate years from 2018 to current year
    const currentYear = new Date().getFullYear();
    this.years = Array.from({ length: currentYear - 2017 }, (_, i) => currentYear - i);

    this.pullArticles();
  }

  pullArticles() {
    // Clear the existing articles before fetching new data
    this.articles = [];
    this.immigrationArticles = [];
    this.skilledMigrationArticles = [];
    this.notificationsArticles = [];
    // Reset pagination
    this.immigrationPage = 1;
    this.skilledMigrationPage = 1;
    this.notificationsPage = 1;
    this.loading = true;
    this.newsService.getArticles(this.selectedYear).subscribe({
      next: (response) => {
        if (response && Array.isArray(response.articles)) {
          this.articles = response.articles;
          this.categorizeArticles();
        } else {
          this.articles = [];
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Error fetching articles:', error);
        this.articles = [];
        this.loading = false;
      }
    });
  }


  categorizeArticles() {
    this.immigrationArticles = this.articles.filter(a => a.category.toLowerCase() === 'immigration and citizenship');
    this.skilledMigrationArticles = this.articles.filter(a => a.category.toLowerCase() === 'skilled migration');
    this.notificationsArticles = this.articles.filter(a => a.category.toLowerCase() === 'notifications');
  }

  // Function to calculate total pages
  getPageCount(totalItems: number): number {
    return Math.ceil(totalItems / this.itemsPerPage);
  }

  // Generate page numbers array
  getPageNumbers(totalItems: number): number[] {
    const totalPages = this.getPageCount(totalItems);
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  // Handle pagination navigation
  changePage(category: 'immigration' | 'skilledMigration' | 'notifications', newPage: number) {
    const articlesKey = `${category}Articles` as keyof AhaarticleComponent;
    if (newPage < 1 || !Array.isArray(this[articlesKey]) || newPage > this.getPageCount(this[articlesKey].length)) {
      return;
    }

    (this as any)[`${category}Page`] = newPage;
  }

  redirectGenratePost(article: any) {
    this.router.navigateByUrl('/generate-post', { state: { article: article } });
  }

  isAuthorized(allowedRoles: Role[]): boolean {
    return this.authService.isAuthorized(allowedRoles);
  }

}
