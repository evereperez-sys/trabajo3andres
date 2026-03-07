# Microservicio con Docker, Kubernetes, Helm y ArgoCD

## Descripción

Este proyecto implementa un **microservicio básico en Node.js** desplegado utilizando tecnologías modernas de contenedores y orquestación.

El objetivo es demostrar el flujo completo de desarrollo y despliegue de un microservicio utilizando:

* **Docker** para la contenerización del servicio
* **Kubernetes** para la orquestación de contenedores
* **Helm** para la gestión de configuraciones y despliegues
* **ArgoCD** para la implementación de GitOps
* **CI/CD** para la automatización del despliegue

Este proyecto fue desarrollado como parte de una actividad académica para poner en práctica arquitecturas basadas en microservicios.

---

# Tecnologías utilizadas

* Node.js
* Docker
* Kubernetes
* Helm
* ArgoCD
* Git
* Pipeline CI/CD

---

# Estructura del proyecto

```
APP/
│
├── microservicio-chart/     # Helm Chart del microservicio
│
├── node_modules/
│
├── app.js                   # Código del microservicio
├── package.json
├── package-lock.json
│
├── Dockerfile               # Construcción de la imagen Docker
├── .dockerignore
├── .gitignore
│
├── deployment.yaml          # Deployment de Kubernetes
├── service.yaml             # Servicio de Kubernetes
│
└── README.md
```

---

# Microservicio

El microservicio está desarrollado en **Node.js** y expone un endpoint HTTP básico para demostrar el funcionamiento del contenedor dentro de Kubernetes.

Ejecutar localmente:

```bash
npm install
node server.js
```

---

# Construcción del contenedor Docker

Construir la imagen:

```bash
docker build -t microservicio-node .
```

Ejecutar el contenedor:

```bash
docker run -p 3000:3000 microservicio-node
```

---

# Despliegue en Kubernetes

Aplicar los manifiestos:

```bash
kubectl apply -f deployment.yaml
kubectl apply -f service.yaml
```

Verificar los pods:

```bash
kubectl get pods
```

Verificar el servicio:

```bash
kubectl get svc
```

---

# Despliegue con Helm

El proyecto incluye un **Helm Chart** para desplegar el microservicio de manera parametrizable.

Instalar el chart:

```bash
helm install microservicio ./microservicio-chart
```

Actualizar el despliegue:

```bash
helm upgrade microservicio ./microservicio-chart
```

---

# Implementación con ArgoCD

ArgoCD permite aplicar el enfoque **GitOps**, donde el estado del clúster se define desde un repositorio Git.

Pasos realizados:

1. Instalación de ArgoCD en el clúster
2. Conexión del repositorio Git
3. Creación de una aplicación en ArgoCD
4. Despliegue automático utilizando Helm charts

ArgoCD monitorea el repositorio y sincroniza automáticamente los cambios en el clúster.

---

# Automatización con CI/CD

Se implementó un pipeline de CI/CD para:

1. Detectar cambios en la rama principal del repositorio
2. Construir la imagen Docker
3. Publicar la imagen en un registry
4. Actualizar el despliegue en Kubernetes mediante Helm y ArgoCD

Esto permite automatizar completamente el ciclo de integración y despliegue.

---

# Flujo de arquitectura

```
Developer → Git Repository → CI Pipeline → Docker Image → Kubernetes Cluster
                                                        ↓
                                                      Helm
                                                        ↓
                                                      ArgoCD
```

---

# Objetivo del proyecto

Este proyecto permite aplicar conocimientos en:

* Arquitectura de **microservicios**
* **Contenerización**
* **Orquestación de contenedores**
* **Infraestructura declarativa**
* **Automatización CI/CD**
* **GitOps**

---

# Autor

Proyecto desarrollado para actividad académica de **Arquitectura de Software / DevOps**.
