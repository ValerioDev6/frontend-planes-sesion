// export interface UsuarioDto {
//   name:         string;
//   tipo_usuario: string;
//   email:        string;
//   updated_at:   Date;
//   created_at:   Date;
//   id:           number;
// }
export const enum KEY_STORAGE {
	DATA_USER = 'DATA_USER'
}
export interface IResponseSingIn {
  access_token: string;
  token_type:   string;
  expires_in:   number;
  user:         User;
}

export interface User {
  id:           number;
  tipo_usuario: string;
  full_name:    string;
  email:        string;
}
