
import { Injectable, inject } from '@angular/core';
import { PerfilRespositoryPort } from '../../../domain/ports/repositories/perfil.respository.port';
import { PerfilEntity } from '../../../domain/entities/perfil.entity';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GetPerfilesUseCase {

  private perfilRepository = inject(PerfilRespositoryPort);

  execute(): Observable<PerfilEntity[]> {
    return this.perfilRepository.getPerfiles();
  }

}