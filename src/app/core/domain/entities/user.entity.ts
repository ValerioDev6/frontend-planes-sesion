
export class UserEntity {
  constructor(
    public id: string,
    public usuario: string,
    public apellidos: string,
    public email: string,
    public edad: number,
    public tipo_usuario: string,
    public estado: boolean,
    public imagen: string,
  ){}
}
