import { Observable } from "rxjs";
import { EstrategiasEntity } from "../../entities/ayudas/estrategias.entity";



export abstract class EstrategiasRespositoryPort {

  abstract getEstrategias(): Observable<EstrategiasEntity[]>;
  abstract addEstrategias(estrategias: EstrategiasEntity):Observable<EstrategiasEntity>;

  abstract updateEstrategias( estrategias: EstrategiasEntity):Observable<void> ;

  abstract deleteEstrategias( id: string):Observable<void>;

  abstract getEstrategiasById(id: string):Observable<EstrategiasEntity>;


}