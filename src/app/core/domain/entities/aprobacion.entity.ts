export class AprobacionEntity{
  constructor(
    public id:               string,
    public estado:           string,
    public fecha_aprobacion: Date,
    public id_plan_sesion:   string,
    public  nombre_plan:      string,
  ){}
}


