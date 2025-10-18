import { Observable } from "rxjs";
import { CfpEntiTy } from "../../entities/cfp.entity";

export abstract class CpRespositoryPort {
  abstract getCfps(): Observable<CfpEntiTy[]>;
  abstract addCfp(cfp: CfpEntiTy): Observable<CfpEntiTy>;
  abstract updateCfp(cfp: CfpEntiTy): Observable<void>;
  abstract deleteCfp(id: string): Observable<void>;
  abstract getCfpById(id: string): Observable<CfpEntiTy>;
}
