import { Routes } from '@angular/router';
import { AdminLayoutComponent } from './layout/admin-layout/admin-layout.component';
import { PublicLayoutComponent } from './layout/public-layout/public-layout.component';
import { HomeComponent } from './pages/home/home.component';
import { TattooArtistsComponent } from './pages/tattoo-artists/tattoo-artists.component';
import { GalleryComponent } from './pages/gallery/gallery.component';
import { BookingComponent } from './pages/booking/booking.component';
import { ContactComponent } from './pages/contact/contact.component';
import { LoginComponent } from './admin/login/login.component';
import { DashboardComponent } from './admin/dashboard/dashboard.component';
import { AppointmentsComponent } from './admin/appointments/appointments.component';
import { ClientsComponent } from './admin/clients/clients.component';
import { EmployeesComponent } from './admin/employees/employees.component';

export const routes: Routes = [
  {
    path: '',
    component: PublicLayoutComponent,
    children: [
      { path: '', component: HomeComponent },
      { path: 'tattoo-artists', component: TattooArtistsComponent },
      { path: 'gallery', component: GalleryComponent },
      { path: 'booking', component: BookingComponent },
      { path: 'contact', component: ContactComponent },
    ]
  },
  {
    path: 'admin',
    component: AdminLayoutComponent,
    children: [
      { path: 'login', component: LoginComponent },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'appointments', component: AppointmentsComponent },
      { path: 'clients', component: ClientsComponent},
      { path: 'employees', component: EmployeesComponent },
    ]
  }
];
