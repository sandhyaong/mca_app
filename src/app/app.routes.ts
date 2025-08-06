import { ApplicationConfig } from '@angular/core';
import { provideRouter, Routes } from '@angular/router';

import { DashboardComponent } from './components/dashboard/dashboard.component';
import { LoginComponent } from './components/login/login.component';
import { SbsarticleComponent } from './components/sbsarticle/sbsarticle.component';
import { GeneratepostComponent } from './components/generatepost/generatepost.component';
import { PostlistComponent } from './components/postlist/postlist.component';
import { AhaarticleComponent } from './components/ahaarticle/ahaarticle.component';
import { LogsComponent } from './components/logs/logs.component';
import { AddusersComponent } from './components/addusers/addusers.component';
import { ProfileComponent } from './components/profile/profile.component';
import { ReportsComponent } from './components/reports/reports.component';
import { UserslistComponent } from './components/userslist/userslist.component';
import { AuthGuard } from './services/auth.guard';
import { CalendarComponent } from './components/calendar/calendar.component';
import { ConfigurationComponent } from './components/configuration/configuration.component';
import { InternalAnalysisComponent } from './components/internal-analysis/internal-analysis.component';
import { PostDetailComponent } from './components/post-detail/post-detail.component';
import { AddTemplateComponent } from './components/add-template/add-template.component';
import { TemplateListComponent } from './components/template-list/template-list.component';
import { TemplateDetailsComponent } from './components/template-details/template-details.component';
import { TemplatePostComponent } from './components/template-post/template-post.component';
import { EditTemplatePostComponent } from './components/edit-template-post/edit-template-post.component';
import { ViewTemplatePostComponent } from './components/view-template-post/view-template-post.component';
import { ApiCredentialComponent } from './components/api-credential/api-credential.component';
import { ApiCallLogsComponent } from './components/api-call-logs/api-call-logs.component';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' }, // Redirect root to login
    { path: 'login', component: LoginComponent },
    { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard]},
    { path: 'sbsarticle', component: SbsarticleComponent, canActivate: [AuthGuard] },
    { path: 'generate-post', component: GeneratepostComponent, canActivate: [AuthGuard] },
    { path: 'internal-analysis', component: InternalAnalysisComponent, canActivate: [AuthGuard] },
    { path: 'addTemplate', component: AddTemplateComponent, canActivate: [AuthGuard] },
    { path: 'template-list', component: TemplateListComponent, canActivate: [AuthGuard] },
    { path: 'post-list', component: PostlistComponent, canActivate: [AuthGuard] },
    { path: 'post-details', component: PostDetailComponent, canActivate: [AuthGuard] },
    { path: 'template-details', component: TemplateDetailsComponent, canActivate: [AuthGuard] },
    { path: 'template-post', component: TemplatePostComponent, canActivate: [AuthGuard] },
    { path: 'edit-template-post', component: EditTemplatePostComponent, canActivate: [AuthGuard] },
    { path: 'view-template-post', component: ViewTemplatePostComponent, canActivate: [AuthGuard] },
    { path: 'ahaarticle', component: AhaarticleComponent, canActivate: [AuthGuard] },
    { path: 'logs', component: LogsComponent, canActivate: [AuthGuard] },
    { path: 'error-call-logs', component: ApiCallLogsComponent, canActivate: [AuthGuard] },
    { path: 'addusers', component: AddusersComponent, canActivate: [AuthGuard] },
    { path: 'profile', component: ProfileComponent, canActivate: [AuthGuard] },
    { path: 'calendar', component: CalendarComponent, canActivate: [AuthGuard] },
    { path: 'allcredentials', component: ApiCredentialComponent, canActivate: [AuthGuard] },
    { path: 'reports', component: ReportsComponent, canActivate: [AuthGuard] },
    { path: 'configuration', component: ConfigurationComponent, canActivate: [AuthGuard] },
    { path: 'userslist', component: UserslistComponent, canActivate: [AuthGuard] },
    { path: '**', redirectTo: 'login' } // Catch-all route
  ];
