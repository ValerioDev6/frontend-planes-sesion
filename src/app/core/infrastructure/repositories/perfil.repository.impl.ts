import { Injectable, inject } from '@angular/core';
import { PerfilRespositoryPort } from '../../domain/ports/repositories/perfil.respository.port';
import { Observable } from 'rxjs';
import { PerfilEntity } from '../../domain/entities/perfil.entity';
import { PerfilService } from '../services/perfil.service';

@Injectable({
  providedIn: 'root'
})
export class PerfilRepositoryImpl implements PerfilRespositoryPort {
  private _perfilService = inject(PerfilService)

  getPerfiles(): Observable<PerfilEntity[]> {
    return this._perfilService.getPerfiles();
  }
  addPerfil(perfil: PerfilEntity): Observable<PerfilEntity> {
    return this._perfilService.addPerfil( perfil);
  }
  updatePerfil(perfil: PerfilEntity): Observable<void> {
    return this._perfilService.updatePerfil( perfil );
  }
  deletePerfil(id: string): Observable<void> {
    return this._perfilService.deletePerfil( id );
  }
  getPerfilById(id: string): Observable<PerfilEntity> {
    return this._perfilService.getPerfilById( id );
  }
}