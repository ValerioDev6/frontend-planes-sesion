export class FirmaEntity {
  constructor(
    public id:                string,
    public fecha_firma:       Date,
    public id_personal:       string,
    public nombre_personal:   string,
    public firma_url:         string,
    public sello_url:         string,
  ){}
}