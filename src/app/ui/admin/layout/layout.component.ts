import { ChangeDetectionStrategy, Component, HostBinding, OnInit, computed, effect, inject, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { BreadcrumbComponent } from '../../../shared/breadcrumb/breadcrumb.component';
import { MatTooltipModule } from '@angular/material/tooltip';
import {MatIconModule} from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import {MatMenuModule} from '@angular/material/menu';
import {MatListModule} from '@angular/material/list';
import { AuthService } from '../../../core/infrastructure/services/common/auth.service';
import { User } from '../../../core/domain/entities/storage.enum';
import { Observable } from 'rxjs';
import { MENU_ITEMS, MenuItem } from '../../../shared/config/menu-items';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    BreadcrumbComponent,
    MatTooltipModule,
    MatIconModule,
    RouterModule,
    CommonModule,
    MatMenuModule,
    MatListModule,
    MatSlideToggleModule

  ],
  changeDetection:   ChangeDetectionStrategy.OnPush,
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss'
})
export default class LayoutComponent {
  sidebarCollapsed = false;
  configMenuOpen = false;
  menuItems: MenuItem[] = MENU_ITEMS;
  filteredMenuItems: MenuItem[] = [];


  toggleConfigMenu() {
    this.configMenuOpen = !this.configMenuOpen;
  }
  toggleSidebar() {
    this.sidebarCollapsed = !this.sidebarCollapsed;

  }
  toggleSubMenu(item: MenuItem) {
    item.expanded = !item.expanded;
  }
  private _authService = inject(AuthService);
  user$: Observable<User | null> = this._authService.user$;

  logout(){
    this._authService.logout();
  }


  hasRole(roles: string[]): boolean {
    const currentUser = this._authService['user'].value;
    return currentUser ? roles.includes(currentUser.tipo_usuario) : false;
  }

  // DarkMode
  private darkMode = signal<boolean>(
    JSON.parse(window.localStorage.getItem('darkMode') ?? 'null')
  );

  protected readonly darkmode$ = computed( () => this.darkMode())

  @HostBinding('class.dark') get mode(){
    return this.darkMode();
  }
  setDarkMode() {
    this.darkMode.set(!this.darkMode())
  }


  constructor(){
    effect( () => {
      window.localStorage.setItem('darkMode', JSON.stringify(this.darkMode()))
    })
  }
}
