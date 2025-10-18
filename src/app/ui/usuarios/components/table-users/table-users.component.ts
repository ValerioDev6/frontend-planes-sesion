import { AfterViewInit, Component, OnInit, ViewChild, inject } from '@angular/core';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDialog } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSelectModule } from '@angular/material/select';
import { CommonModule } from '@angular/common';
import { UserEntity } from '../../../../core/domain/entities/user.entity';
import Swal from 'sweetalert2';
import { ModalUserComponent } from '../modal-user/modal-user.component';
import { MatButtonModule } from '@angular/material/button';
import { GetUserUseCase, deleteUserUseCase } from '../../../../core/aplication/use-cases/users';


@Component({
  selector: 'app-table-users',
  standalone: true,
  imports: [
    MatFormFieldModule,
    MatTooltipModule,
    MatIconModule,
    MatInputModule,
    MatTableModule,
    MatSortModule,
    MatButtonModule,
    MatPaginatorModule,
    MatSelectModule,
    CommonModule
  ],
  templateUrl: './table-users.component.html',
  styleUrl: './table-users.component.scss'
})
export class TableUsersComponent implements OnInit, AfterViewInit {


  public user!: UserEntity;
  public users: UserEntity[] = [];
  private getTasksUserCase = inject(GetUserUseCase);
  private deleteUserUseCase = inject(deleteUserUseCase);
  public _dialog = inject(MatDialog);
  getEstadoUsers(estado: boolean) {
    return estado ? 'ACTIVO' : 'INACTIVO'
  }

  displayedColumns: string[] = [
    'id', 'usuario', 'apellidos', 'email', 'edad',
     'tipo_usuario','estado','imagen','acciones'
    ]

  dataSource = new MatTableDataSource(this.users)

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;


  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  filterByStatus(status: string) {
    this.dataSource.filterPredicate = (data: UserEntity, filter: string) => {
      if (filter === 'all') return true;

      return filter === 'activo' ? data.estado : !data.estado;
    }

    this.dataSource.filter = status;
  }

  ngOnInit(): void {
    this.loadDataSource();
  }


  private loadDataSource(): void {
    this.getTasksUserCase.execute().subscribe({
      next: (users: UserEntity[]) => {
        this.users = users;
        this.dataSource = new MatTableDataSource(this.users);
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
      },
      error: (error) => {
        console.error("Error al cargar las tareas", error);
      }
    });
  }

  openAddEditUser(id?: string): void {
    const dialogRef = this._dialog.open(ModalUserComponent, {
      width: '550px',
      disableClose: true,
      data: { id: id },
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadDataSource();
      }
    });
  }

  onDeleteUser(user: UserEntity) {
     Swal.fire({
       title: '¿Está seguro?',
       text: `Este proceso no es reversible. Está a punto de eliminar la tarea "${user.usuario}"`,
       icon: 'warning',
       showCancelButton: true,
       confirmButtonColor: '#3085d6',
       cancelButtonColor: '#d33',
       confirmButtonText: 'Eliminar',
       cancelButtonText: 'Cancelar',
       customClass: {
         title: 'text-lg font-bold text-gray-800',
         cancelButton: 'bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-md focus:outline-none focus:ring focus:border-red-500',
         confirmButton: 'bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-md focus:outline-none focus:ring focus:border-blue-500'
       }
     }).then((result) => {
       if (result.isConfirmed) {
         this.deleteUser(user.id);
       }
     });
   }

   deleteUser(userId: string) {
     this.deleteUserUseCase.execute(userId).subscribe({
       next: () => {
         Swal.fire({
           title: 'Eliminado',
           text: 'La tarea ha sido eliminada con éxito.',
           icon: 'success',
           timer: 2000,
           showConfirmButton: false
         });
         this.loadDataSource();
       },
       error: (error) => {
         console.error("Error al eliminar la tarea", error);
         Swal.fire('Error', 'No se pudo eliminar la tarea. Por favor, intente de nuevo.', 'error');
       }
     });
  }
}
