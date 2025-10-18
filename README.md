# Sistema de Gestión Educativa

![Angular](https://img.shields.io/badge/Angular-17-red)
![Angular Material](https://img.shields.io/badge/Angular%20Material-17-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Architecture](https://img.shields.io/badge/Architecture-Hexagonal-green)

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 17.3.8.

## 📋 Descripción

Sistema de gestión integral para instituciones educativas que permite administrar planes de sesión, recursos académicos, personal docente, estudiantes y procesos de aprobación. Desarrollado con **Angular 17** y **Angular Material** siguiendo los principios de **Arquitectura Hexagonal** en el frontend.

## 🏗️ Arquitectura Hexagonal (Frontend)

Este proyecto implementa **Arquitectura Hexagonal** (también conocida como Ports & Adapters) en el lado del cliente, organizando el código en capas claramente definidas:

```
src/app/core/
├── domain/          # 🎯 Capa de Dominio (Núcleo)
│   ├── entities/    # Entidades de negocio
│   ├── mappers/     # Transformadores de datos
│   └── ports/       # Interfaces (contratos)
│
├── application/     # 📦 Capa de Aplicación
│   └── use-cases/   # Casos de uso del negocio
│
└── infrastructure/  # 🔌 Capa de Infraestructura
    ├── adapters/    # Implementaciones técnicas
    ├── dto/         # Objetos de transferencia
    ├── repositories/# Implementaciones de repositorios
    └── services/    # Servicios de infraestructura
```

### Principios de la Arquitectura

#### 1️⃣ **Domain (Dominio)**
- **Entities**: Modelos de negocio puros, sin dependencias externas
- **Ports**: Interfaces que definen contratos (Repository Ports)
- **Mappers**: Transforman entre DTOs y Entidades

#### 2️⃣ **Application (Aplicación)**
- **Use Cases**: Lógica de negocio específica
- Orquesta el flujo entre dominio e infraestructura
- Independiente de frameworks

#### 3️⃣ **Infrastructure (Infraestructura)**
- **Repositories**: Implementan los ports del dominio
- **Adapters**: HTTP, Storage (localStorage)
- **DTOs**: Formato de datos para comunicación externa
- **Services**: Servicios técnicos (autenticación, APIs)

#### 4️⃣ **UI (Interfaz de Usuario)**
- Componentes Angular
- Solo consume Use Cases
- No conoce detalles de implementación

## 🚀 Características Principales

### Módulos del Sistema

- **👥 Gestión de Usuarios**: CRUD de usuarios con roles y permisos
- **🏫 Gestión de Escuelas**: Administración de CFP y direcciones zonales
- **📚 Gestión Académica**: 
  - Carreras, materias y semestres
  - Temas y tareas
  - Planes de sesión (teóricos y prácticos)
- **🛠️ Recursos Educativos**:
  - Equipos, herramientas e instrumentos
  - Máquinas y materiales
  - Otros recursos
- **📝 Planificación Didáctica**:
  - Objetivos de aprendizaje
  - Actividades educativas
  - Metodologías y estrategias
  - Medios y ayudas didácticas
- **✅ Sistema de Aprobación**: Workflow de revisión y aprobación
- **👨‍🏫 Gestión de Personal**: Docentes y personal administrativo
- **📊 Dashboard**: Métricas y estadísticas del sistema

## 🛠️ Tecnologías

- **Framework**: Angular 17 (Standalone Components)
- **UI Library**: Angular Material 17
- **Styling**: SCSS + Tailwind CSS
- **State Management**: Services + RxJS
- **HTTP Client**: Angular HttpClient
- **Routing**: Angular Router
- **Forms**: Reactive Forms

## 📦 Estructura del Proyecto

```
src/
├── app/
│   ├── core/                    # Arquitectura Hexagonal
│   │   ├── domain/             # Lógica de negocio pura
│   │   ├── application/        # Casos de uso
│   │   └── infrastructure/     # Implementaciones técnicas
│   │
│   ├── shared/                 # Componentes y utilidades compartidas
│   │   ├── components/         # Componentes reutilizables
│   │   ├── config/            # Configuraciones
│   │   ├── constants/         # Constantes y endpoints
│   │   └── service/           # Servicios compartidos
│   │
│   ├── ui/                    # Módulos de interfaz
│   │   ├── admin/            # Panel de administración
│   │   ├── auth/             # Autenticación
│   │   ├── dashboard/        # Dashboard principal
│   │   ├── estudiantes/      # Gestión de estudiantes
│   │   ├── planSesion/       # Planes de sesión
│   │   ├── recursos/         # Recursos educativos
│   │   └── usuarios/         # Gestión de usuarios
│   │
│   ├── app.routes.ts         # Configuración de rutas
│   └── app.config.ts         # Configuración de la aplicación
│
├── assets/                   # Recursos estáticos
├── environments/             # Variables de entorno
└── styles/                   # Estilos globales
```

## 🔧 Instalación

### Prerrequisitos

- Node.js >= 18.x
- npm >= 9.x
- Angular CLI 17

### Pasos de Instalación

1. **Clonar el repositorio**
```bash
git clone <url-repositorio>
cd <nombre-proyecto>
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**
```typescript
// src/environments/environment.ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api'
};
```

## 🏃‍♂️ Scripts Disponibles

### Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

### Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

### Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

### Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

### Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## 📐 Patrones de Diseño Implementados

### Repository Pattern
```typescript
// Port (Domain)
export interface UserRepositoryPort {
  getAll(): Observable<User[]>;
  getById(id: string): Observable<User>;
  add(user: User): Observable<User>;
  update(id: string, user: User): Observable<User>;
  delete(id: string): Observable<void>;
}

// Implementation (Infrastructure)
export class UserRepositoryImpl implements UserRepositoryPort {
  constructor(private http: HttpAdapter) {}
  // ... implementación
}
```

### Use Case Pattern
```typescript
export class GetUsersUseCase {
  constructor(private userRepository: UserRepositoryPort) {}
  
  execute(): Observable<User[]> {
    return this.userRepository.getAll();
  }
}
```

### Mapper Pattern
```typescript
export class UserMapper {
  static toDomain(dto: UserDTO): User {
    return new User(/* mapeo */);
  }
  
  static toDTO(entity: User): UserDTO {
    return { /* mapeo */ };
  }
}
```

## 🔐 Seguridad

- **Guards**: Protección de rutas con `AuthGuard` y `RoleGuard`
- **Interceptors**: 
  - `ApiInterceptor`: Añade tokens de autenticación
  - `ErrorApiInterceptor`: Manejo centralizado de errores
- **Storage**: Servicio de almacenamiento seguro (localStorage)

## 🎨 Componentes Reutilizables

- **TablaGenerica**: Tabla configurable con Angular Material
- **ModalGenerico**: Modal reutilizable para formularios
- **Breadcrumb**: Navegación contextual
- **Card**: Tarjetas de dashboard

## 📱 Responsive Design

El sistema está optimizado para:
- 💻 Desktop (1920px+)
- 💻 Laptop (1366px - 1919px)
- 📱 Tablet (768px - 1365px)
- 📱 Mobile (320px - 767px)

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add: nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

### Convenciones de Commits

- `Add:` Nueva funcionalidad
- `Fix:` Corrección de bug
- `Update:` Actualización de código existente
- `Remove:` Eliminación de código
- `Refactor:` Refactorización

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.


---

⭐ Si este proyecto te fue útil, considera darle una estrella en GitHub!