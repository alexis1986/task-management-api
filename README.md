# 🚀 Task Management Application

Una aplicación completa de gestión de tareas construida con **NestJS**, **TypeORM**, **PostgreSQL**, y **Handlebars**. Este proyecto full-stack demuestra las mejores prácticas en desarrollo backend, frontend, contenerización con Docker, y despliegue automatizado con Infrastructure as Code (Terraform).

[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![NestJS](https://img.shields.io/badge/NestJS-10.0-red.svg)](https://nestjs.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.1-blue.svg)](https://www.typescriptlang.org/)
[![Docker](https://img.shields.io/badge/Docker-Ready-blue.svg)](https://www.docker.com/)
[![Terraform](https://img.shields.io/badge/Terraform-IaC-purple.svg)](https://www.terraform.io/)

## 📋 Tabla de Contenidos

- [Características](#-características)
- [Tecnologías](#-tecnologías)
- [Arquitectura del Proyecto](#-arquitectura-del-proyecto)
- [Instalación Local](#-instalación-local)
- [API Endpoints](#-api-endpoints)
- [Docker](#-docker)
- [Despliegue con Terraform](#-despliegue-con-terraform)
- [Estrategia de Git](#-estrategia-de-git)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Variables de Entorno](#-variables-de-entorno)
- [Scripts Disponibles](#-scripts-disponibles)
- [Contribución](#-contribución)

## ✨ Características

### Backend
- **API REST completa** con operaciones CRUD para tareas
- **Validación de datos** con class-validator
- **Base de datos PostgreSQL** con TypeORM
- **Health checks** y monitoreo básico
- **Documentación API** integrada

### Frontend
- **Interfaz web moderna** construida con Handlebars
- **Diseño responsivo** que funciona en móvil y desktop
- **Dashboard interactivo** con estadísticas en tiempo real
- **Gestión completa de tareas** (crear, editar, completar, eliminar)
- **Notificaciones toast** para feedback del usuario
- **Filtrado de tareas** por estado (pendientes/completadas)
- **Modales elegantes** para creación y edición

### DevOps & Deployment
- **Contenerización** con Docker multi-stage
- **Infrastructure as Code** con Terraform
- **Despliegue automatizado** en DigitalOcean
- **Configuración de entorno** flexible
- **Seguridad** con usuarios no-root en Docker
- **Logs estructurados** y rotación automática

## 🛠 Tecnologías

### Backend
- **[NestJS](https://nestjs.com/)** - Framework de Node.js progresivo
- **[TypeORM](https://typeorm.io/)** - ORM para TypeScript y JavaScript
- **[PostgreSQL](https://www.postgresql.org/)** - Base de datos relacional
- **[TypeScript](https://www.typescriptlang.org/)** - Superset tipado de JavaScript
- **[class-validator](https://github.com/typestack/class-validator)** - Validación basada en decoradores

### Frontend
- **[Handlebars](https://handlebarsjs.com/)** - Motor de plantillas para vistas dinámicas
- **[CSS3](https://www.w3.org/Style/CSS/)** - Estilos modernos con variables CSS y Flexbox/Grid
- **[JavaScript ES6+](https://developer.mozilla.org/en-US/docs/Web/JavaScript)** - Funcionalidad interactiva del lado del cliente
- **[Font Awesome](https://fontawesome.com/)** - Iconografía profesional
- **[Google Fonts (Inter)](https://fonts.google.com/specimen/Inter)** - Tipografía moderna

### DevOps & Infrastructure
- **[Docker](https://www.docker.com/)** - Contenerización de aplicaciones
- **[Docker Compose](https://docs.docker.com/compose/)** - Orquestación de contenedores
- **[Terraform](https://www.terraform.io/)** - Infrastructure as Code
- **[DigitalOcean](https://www.digitalocean.com/)** - Proveedor de cloud computing

### Herramientas de Desarrollo
- **[ESLint](https://eslint.org/)** - Linting de código
- **[Prettier](https://prettier.io/)** - Formateo de código
- **[Jest](https://jestjs.io/)** - Framework de testing

## 🏗 Arquitectura del Proyecto

El proyecto sigue una arquitectura modular y escalable:

```
📦 Task Management Application
├── 📱 Frontend (Handlebars + CSS + JS)
│   ├── Views (Dashboard, Tasks, About)
│   ├── Static Assets (CSS, JavaScript)
│   ├── Interactive UI (Modals, Toast)
│   └── Responsive Design
├── 🎯 NestJS Backend
│   ├── View Controllers (Frontend routes)
│   ├── API Controllers (REST endpoints)
│   ├── Services (Business logic)
│   ├── Entities (Database models)
│   └── DTOs (Data validation)
├── 🐳 Docker Containerization
│   ├── Multi-stage Dockerfile
│   ├── Docker Compose (local dev)
│   └── Production compose
└── 🏢 Terraform Infrastructure
    ├── DigitalOcean Droplet
    ├── Floating IP
    ├── Firewall rules
    └── Automated deployment
```

### Flujo de Datos
```
Usuario → Frontend (Handlebars) → View Controller → API Controller → Service → Repository → PostgreSQL
                     ↕                              ↕                            ↓
                JavaScript ←────── REST API ←────── NestJS ←──────────── TypeORM
```

## 🚀 Instalación Local

### Prerrequisitos
- Node.js 18+
- npm o yarn
- Docker y Docker Compose
- PostgreSQL (opcional, se puede usar Docker)

### Pasos de Instalación

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/tu-usuario/task-management-api.git
   cd task-management-api
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   ```bash
   cp .env.example .env
   ```
   
   Editar `.env` con tus configuraciones:
   ```env
   NODE_ENV=development
   PORT=3000
   DATABASE_URL=postgresql://postgres:postgres@localhost:5432/task_management
   ```

4. **Ejecutar con Docker Compose (Recomendado)**
   ```bash
   docker-compose up -d
   ```

5. **O ejecutar en modo desarrollo**
   ```bash
   # Asegurar que PostgreSQL esté ejecutándose
   npm run start:dev
   ```

6. **Verificar la instalación**
   
   Frontend (Interfaz Web):
   ```
   http://localhost:3000
   ```
   
   API (Endpoints REST):
   ```bash
   curl http://localhost:3000/api/tasks/stats
   ```

## 📚 API Endpoints

### Tareas (Tasks)

| Método | Endpoint | Descripción | Body |
|--------|----------|-------------|------|
| `GET` | `/api/tasks` | Obtener todas las tareas | - |
| `GET` | `/api/tasks?isDone=true` | Filtrar tareas completadas | - |
| `GET` | `/api/tasks/:id` | Obtener tarea específica | - |
| `POST` | `/api/tasks` | Crear nueva tarea | `{ "title": "string", "isDone": boolean }` |
| `PATCH` | `/api/tasks/:id` | Actualizar tarea | `{ "title": "string", "isDone": boolean }` |
| `PATCH` | `/api/tasks/:id/complete` | Marcar como completada | - |
| `PATCH` | `/api/tasks/:id/pending` | Marcar como pendiente | - |
| `DELETE` | `/api/tasks/:id` | Eliminar tarea | - |

### Estadísticas

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/tasks/stats` | Obtener estadísticas de tareas |

### Ejemplos de Uso

```bash
# Crear una tarea
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Completar documentación API", "isDone": false}'

# Obtener todas las tareas
curl http://localhost:3000/api/tasks

# Marcar tarea como completada
curl -X PATCH http://localhost:3000/api/tasks/1/complete

# Obtener estadísticas
curl http://localhost:3000/api/tasks/stats
```

## 📱 Interfaz Web (Frontend)

La aplicación incluye una interfaz web completa construida con Handlebars que permite gestionar tareas de forma intuitiva.

### Características de la Interfaz

- **Dashboard Principal** (`/`) - Vista general con estadísticas y tareas recientes
- **Gestión de Tareas** (`/tasks`) - Lista completa de tareas con filtros
- **Tareas Pendientes** (`/tasks/pending`) - Solo tareas por completar
- **Tareas Completadas** (`/tasks/completed`) - Solo tareas finalizadas
- **Información** (`/about`) - Detalles del proyecto y tecnologías

### Funcionalidades Interactivas

✔️ **Crear Tareas** - Modal elegante para agregar nuevas tareas
✔️ **Editar Tareas** - Modificar título y estado de tareas existentes
✔️ **Cambiar Estado** - Marcar como completado/pendiente con un click
✔️ **Eliminar Tareas** - Remover tareas con confirmación
✔️ **Filtros Visuales** - Ver todas, pendientes o completadas
✔️ **Estadísticas** - Dashboard con métricas en tiempo real
✔️ **Notificaciones** - Toast messages para feedback del usuario
✔️ **Responsive** - Funciona perfectamente en móvil y desktop

### Atajos de Teclado

- **Ctrl/Cmd + N** - Crear nueva tarea
- **Escape** - Cerrar modales

### Tecnologías del Frontend

- **Handlebars** - Motor de plantillas dinámicas
- **CSS3 Variables** - Sistema de diseño coherente
- **JavaScript ES6+** - Funcionalidad moderna del lado del cliente
- **Fetch API** - Comunicación asíncrona con el backend
- **CSS Grid/Flexbox** - Layout responsivo

## 🐳 Docker

### Desarrollo Local

```bash
# Construir y ejecutar todos los servicios
docker-compose up -d

# Ver logs
docker-compose logs -f api

# Parar servicios
docker-compose down
```

### Producción

```bash
# Usar configuración de producción
docker-compose -f docker-compose.prod.yml up -d

# Actualizar aplicación
docker-compose -f docker-compose.prod.yml pull
docker-compose -f docker-compose.prod.yml up -d
```

### Características del Dockerfile

- **Multi-stage build** para optimización
- **Usuario no-root** para seguridad
- **Health checks** integrados
- **Imagen base Alpine** para tamaño reducido
- **Cache de dependencias** optimizado

## ☁️ Despliegue con Terraform

### Prerrequisitos para Despliegue

1. **Cuenta de DigitalOcean** y token API
2. **Terraform** instalado (v1.0+)
3. **Claves SSH** generadas
4. **Base de datos PostgreSQL** (managed database recomendada)

### Configuración de Terraform

1. **Navegar al directorio de Terraform**
   ```bash
   cd terraform
   ```

2. **Copiar variables de ejemplo**
   ```bash
   cp terraform.tfvars.example terraform.tfvars
   ```

3. **Configurar terraform.tfvars**
   ```hcl
   do_token = "dop_v1_tu_token_digitalocean"
   ssh_key_path = "~/.ssh/id_rsa.pub"
   ssh_private_key_path = "~/.ssh/id_rsa"
   region = "nyc3"
   database_url = "postgresql://user:pass@db.host:5432/task_management"
   ```

### Comandos de Despliegue

```bash
# Inicializar Terraform
terraform init

# Planificar el despliegue
terraform plan

# Aplicar la infraestructura
terraform apply

# Ver outputs
terraform output

# Destruir infraestructura (si es necesario)
terraform destroy
```

### Recursos Creados

- **Droplet Ubuntu 22.04** (s-1vcpu-1gb)
- **Floating IP** (IP estática)
- **Firewall** con reglas de seguridad
- **SSH Key** para acceso seguro
- **Proyecto DigitalOcean** para organización

### Post-Despliegue

Después del despliegue exitoso, obtendrás:

```bash
# Información de conexión
terraform output deployment_info

# Conectar por SSH
ssh ubuntu@<floating_ip>

# Verificar aplicación
curl http://<floating_ip>/api/tasks/stats
```

## 📈 Estrategia de Git

Este proyecto utiliza commits semánticos y estructurados para demostrar las mejores prácticas de desarrollo:

### Secuencia de Commits Profesionales

```bash
# 1. Configuración inicial del proyecto
feat: Initial project setup
- Initialize NestJS application
- Add package.json with dependencies
- Configure TypeScript and Nest CLI
- Add basic project structure

# 2. Implementación de la entidad Task
feat: Add Task entity and service with CRUD logic
- Create Task entity with TypeORM decorators
- Implement TasksService with full CRUD operations
- Add DTOs for data validation
- Configure database relationships

# 3. Controladores y endpoints REST
feat: Add Task controller with REST endpoints
- Implement TasksController with all endpoints
- Add route handlers for CRUD operations
- Configure request validation pipes
- Add error handling and HTTP status codes

# 4. Configuración de base de datos
refactor: Configure TypeORM and project module
- Set up AppModule with database configuration
- Configure environment variables
- Add TasksModule integration
- Set up database connection with SSL support

# 5. Contenerización
ci: Add Docker configuration
- Create multi-stage Dockerfile
- Add docker-compose.yml for development
- Configure production Docker setup
- Add health checks and security measures

# 6. Infrastructure as Code
infra: Add Terraform configuration for DigitalOcean
- Create Terraform main configuration
- Add variables and outputs
- Configure DigitalOcean provider
- Set up automated deployment pipeline
```

### Importancia de Cada Commit

- **feat: Initial project setup** - Demuestra capacidad de arquitectura de proyectos
- **feat: Add Task entity** - Muestra dominio de ORM y modelado de datos
- **feat: Add Task controller** - Evidencia conocimiento de APIs REST
- **refactor: Configure TypeORM** - Demuestra integración de sistemas
- **ci: Add Docker configuration** - Muestra habilidades de DevOps
- **infra: Add Terraform** - Evidencia expertise en Infrastructure as Code

## 📁 Estructura del Proyecto

```
task-management-api/
├── 📄 README.md                     # Documentación principal
├── 📄 package.json                  # Dependencias y scripts
├── 📄 tsconfig.json                 # Configuración TypeScript
├── 📄 nest-cli.json                 # Configuración NestJS CLI
├── 📄 .env.example                  # Variables de entorno de ejemplo
├── 📄 .gitignore                    # Archivos ignorados por Git
├── 📄 Dockerfile                    # Configuración Docker multi-stage
├── 📄 docker-compose.yml            # Orquestación local
├── 📄 docker-compose.prod.yml       # Configuración de producción
├── 📄 init.sql                      # Script de inicialización DB
│
├── 📂 src/                          # Código fuente
│   ├── 📄 main.ts                   # Punto de entrada
│   ├── 📄 app.module.ts             # Módulo principal
│   └── 📂 tasks/                    # Módulo de tareas
│       ├── 📄 tasks.entity.ts       # Entidad TypeORM
│       ├── 📄 tasks.service.ts      # Lógica de negocio
│       ├── 📄 tasks.controller.ts   # Controlador REST
│       ├── 📄 tasks.module.ts       # Módulo de configuración
│       └── 📂 dto/                  # Data Transfer Objects
│           └── 📄 task.dto.ts       # DTOs de validación
│
└── 📂 terraform/                    # Infrastructure as Code
    ├── 📄 main.tf                   # Configuración principal
    ├── 📄 variables.tf              # Definición de variables
    ├── 📄 outputs.tf                # Outputs de Terraform
    └── 📄 terraform.tfvars.example  # Variables de ejemplo
```

## 🔧 Variables de Entorno

| Variable | Descripción | Valor por Defecto | Requerida |
|----------|-------------|-------------------|-----------|
| `NODE_ENV` | Entorno de ejecución | `development` | ❌ |
| `PORT` | Puerto de la aplicación | `3000` | ❌ |
| `DATABASE_URL` | URL de conexión PostgreSQL | - | ✅ |
| `DB_USER` | Usuario de base de datos | `postgres` | ❌ |
| `DB_PASSWORD` | Contraseña de base de datos | `postgres` | ❌ |
| `DB_HOST` | Host de base de datos | `localhost` | ❌ |
| `DB_PORT` | Puerto de base de datos | `5432` | ❌ |
| `DB_NAME` | Nombre de base de datos | `task_management` | ❌ |

## 📜 Scripts Disponibles

```bash
# Desarrollo
npm run start:dev          # Servidor en modo desarrollo
npm run start:debug        # Servidor con debugging
npm run build              # Compilar aplicación
npm run start:prod         # Ejecutar en producción

# Calidad de Código
npm run lint               # Ejecutar ESLint
npm run format             # Formatear código con Prettier

# Testing
npm run test               # Ejecutar tests unitarios
npm run test:watch         # Tests en modo watch
npm run test:cov           # Tests con cobertura
npm run test:e2e           # Tests end-to-end
```

## 🔒 Seguridad

- **Validación de entrada** con class-validator
- **Variables de entorno** para datos sensibles
- **Usuario no-root** en contenedores Docker
- **Firewall configurado** en DigitalOcean
- **SSL/TLS** habilitado para producción
- **Rate limiting** (configurado para futuras versiones)

## 🚦 Monitoreo y Salud

- **Health checks** en Docker
- **Logs estructurados** con rotación automática
- **Endpoint de estadísticas** para monitoreo
- **Métricas básicas** de aplicación

## 📈 Próximas Características

- [ ] Autenticación JWT
- [ ] Cache con Redis
- [ ] Documentación OpenAPI/Swagger
- [ ] Tests automatizados completos
- [ ] CI/CD con GitHub Actions
- [ ] Rate limiting
- [ ] Logging avanzado con Winston
- [ ] Métricas con Prometheus

## 🤝 Contribución

Las contribuciones son bienvenidas. Por favor:

1. Haz fork del proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está licenciado bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## 👨‍💻 Autor

**Tu Nombre**
- LinkedIn: [tu-perfil-linkedin](https://linkedin.com/in/tu-perfil)
- GitHub: [@tu-usuario](https://github.com/tu-usuario)
- Email: tu-email@ejemplo.com

---

⭐ **¡Dale una estrella a este repositorio si te resulta útil!**

📧 **¿Preguntas?** No dudes en contactarme o crear un issue.

🚀 **¡Gracias por revisar mi proyecto!** Este repositorio demuestra mis habilidades en desarrollo backend, DevOps, y las mejores prácticas de la industria.
