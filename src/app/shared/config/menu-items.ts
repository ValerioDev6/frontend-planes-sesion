export type ValidRole = 'instructor' | 'jefatura';

export interface MenuItem {
  path: string;
  title: string;
  icon: string;
  roles: ValidRole[];
  children?: MenuItem[];
  expanded?: boolean; // Add this line
}

export const MENU_ITEMS: MenuItem[] = [
  {
    path: './dashboard',
    title: 'Dashboard',
    icon: 'dashboard',
    roles: ['instructor', 'jefatura'],
  },
  {
    path: './usuarios/lista-usuarios',
    title: 'Usuarios',
    icon: 'people',
    roles: ['instructor', 'jefatura'],
  },

  {
    path: './direccion-zonal/lista-direcciones',
    title: 'Direcciones Zonales',
    icon: 'location_on',
    roles: ['instructor', 'jefatura'],
  },

  {
    path: './cfps/lista-cfps',
    title: 'CFPS',
    icon: 'school',
    roles: ['instructor', 'jefatura'],
  },
  {
    path: './configuraciones',
    title: 'Configuraciones',
    icon: 'settings',
    roles: ['instructor', 'jefatura'],
    children: [
      {
        path: './personal/lista-personal',
        title: 'Personal',
        icon: 'groups',
        roles: ['instructor', 'jefatura'],
      },

      {
        path: './perfiles/lista-perfil',
        title: 'Perfiles',
        icon: 'manage_accounts',
        roles: ['instructor', 'jefatura'],
      },

      {
        path: './firmas/lista-firmas',
        title: 'Firmas',
        icon: 'fingerprint',
        roles: ['instructor', 'jefatura'],
      },

      {
        path: './aprobacion/lista-aprobacion',
        title: 'Aprobacion',
        icon: 'check_circle',
        roles: ['instructor', 'jefatura'],
      }


    ],
  },
  {
    path: './estudiantes',
    title: 'Gestion Estudiantes',
    icon: 'admin_panel_settings', // Icono de escuela/educación
    roles: ['instructor', 'jefatura'],

    children: [
      {
        path: './estudiantes/escuelas',
        title: 'Escuela',
        icon: 'account_balance', // Icono de edificio/institución
        roles: ['instructor', 'jefatura'],
      },
      {
        path: './estudiantes/carrera',
        title: 'Carrera',
        icon: 'timeline', // Icono de línea de tiempo/progreso
        roles: ['instructor', 'jefatura'],
      },
      {
        path: './estudiantes/materia',
        title: 'Materia',
        icon: 'book', // Icono de libro
        roles: ['instructor', 'jefatura'],
      },
      {
        path: './estudiantes/semestre',
        title: 'Semestre',
        icon: 'date_range', // Icono de calendario
        roles: ['instructor', 'jefatura'],
      },
      {
        path: './estudiantes/tema',
        title: 'Tema',
        icon: 'task', // Icono de tema/asunto
        roles: ['instructor', 'jefatura'],
      },
      {
        path: './estudiantes/tarea',
        title: 'Tarea',
        icon: 'subject', // Icono de tema/asunto
        roles: ['instructor', 'jefatura'],
      },
    ],
  },
  {
    path: './ayudas',
    title: 'Ayudas',
    icon: 'help',
    roles: ['instructor', 'jefatura'],

    children: [
      {
        path: './ayudas/principal',
        title: 'Principal',
        icon: 'help_center',
        roles: ['instructor', 'jefatura'],
      },
      {
        path: './ayudas/estrategias',
        title: 'Estrategias',
        icon: 'psychology',
        roles: ['instructor', 'jefatura'],
      },
      {
        path: './ayudas/medios',
        title: 'Medios',
        icon: 'devices',
        roles: ['instructor', 'jefatura'],
      },
      {
        path: './ayudas/metodologias',
        title: 'Metodologias',
        icon: 'schema',
        roles: ['instructor', 'jefatura'],
      },
    ],
  },

  {
    path: './recursos',
    title: 'Recursos',
    icon: 'business',
    roles: ['instructor', 'jefatura'],
    children: [
      {
        path: './recursos/materiales',
        title: 'Materiales',
        icon: 'inventory',
        roles: ['instructor', 'jefatura'],
      },
      {
        path: './recursos/herramientas',
        title: 'Herramientas',
        icon: 'build',
        roles: ['instructor', 'jefatura'],
      },
      {
        path: './recursos/maquinas',
        title: 'Máquinas',
        icon: 'precision_manufacturing',
        roles: ['instructor', 'jefatura'],
      },
      {
        path: './recursos/equipos',
        title: 'Equipos',
        icon: 'construction',
        roles: ['instructor', 'jefatura'],
      },
      {
        path: './recursos/instrumentos',
        title: 'Instrumentos',
        icon: 'tune',
        roles: ['instructor', 'jefatura'],
      },
      {
        path: './recursos/otros',
        title: 'Otros',
        icon: 'more_horiz',
        roles: ['instructor', 'jefatura'],
      },
    ],
  },
  {
    path: './planes-sesion',
    title: 'Plan Sesion',
    icon: 'folder',
    roles: ['instructor', 'jefatura'],
    children: [
      {
        path: './planes-sesion/plan-general',
        title: 'Plan Sesion Tal',
        icon: 'analytics',
        roles: ['instructor', 'jefatura'],
      },
      {
        path: './planes-sesion/plan-general-tec',
        title: 'Plan Sesion Tec',
        icon: 'analytics',
        roles: ['instructor', 'jefatura'],
      },
      {
        path: './planes-sesion/tipos-planes',
        title: 'Tipos planes',
        icon: 'category',
        roles: ['instructor', 'jefatura'],
      },
      {
        path: './planes-sesion/actividades',
        title: 'Actividades',
        icon: 'task',
        roles: ['instructor', 'jefatura'],
      },
      {
        path: './planes-sesion/objetivos',
        title: 'Objetivos',
        icon: 'flag',
        roles: ['instructor', 'jefatura'],
      },
    ],
  }

];
