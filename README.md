## Project Architecture

![TaskFlow CI/CD Architecture](docs/10-taskflow-cicd-project-architecture.png)

# TaskFlow – DevOps CI/CD Project

A React-based task management application integrated with a Jenkins CI/CD pipeline, Docker, Docker Hub and AWS EC2.

This project demonstrates how to build a React application, package it into a Docker image, publish the image to Docker Hub and deploy it on an AWS EC2 instance.

---

## 1. Project Overview

**TaskFlow** is a React-based task management application enhanced with a DevOps infrastructure dashboard.

The application includes:

- Task management functionality.
- DevOps infrastructure overview.
- CI/CD pipeline visualization.
- Jenkins build history.
- Docker image information.
- Docker Hub repository details.

The project demonstrates an automated CI/CD workflow using Jenkins and Docker.

## 2. Architecture

```text
Developer
    |
    v
GitHub Repository
    |
    v
Jenkins CI/CD Pipeline
    |
    +-- Checkout Source Code
    |
    +-- Install Dependencies
    |
    +-- Build React Application
    |
    +-- Archive Build Artifacts
    |
    +-- Build Docker Image
    |
    +-- Authenticate with Docker Hub
    |
    +-- Push Docker Image
    |
    v
Docker Hub
    |
    v
AWS EC2 Instance
    |
    +-- Pull Docker Image
    |
    +-- Run Docker Container
    |
    v
TaskFlow Application
```

## 3. Technologies Used

| Technology | Purpose                           |
| ---------- | --------------------------------- |
| React.js   | Frontend application              |
| Vite       | Development server and build tool |
| JavaScript | Application functionality         |
| CSS        | User interface styling            |
| Git        | Version control                   |
| GitHub     | Source code repository            |
| Jenkins    | CI/CD automation                  |
| Docker     | Application containerization      |
| Docker Hub | Container image registry          |
| AWS EC2    | Cloud deployment                  |

## 4. Project Structure

```text
task-management-dashboard-react/
|
+-- public/
|
+-- src/
|   +-- App.jsx
|   +-- App.css
|   +-- main.jsx
|
+-- Dockerfile
+-- package.json
+-- package-lock.json
+-- Jenkinsfile
+-- index.html
+-- vite.config.js
+-- README.md
```

## 5. Local Application Setup

### Prerequisites

Install the following:

- Node.js and npm
- Git
- Visual Studio Code

### Clone the repository

```bash
git clone https://github.com/karthick61201/taskflow-react-cicd.git
```

### Navigate to the project directory

```bash
cd taskflow-react-cicd
```

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Open the local URL provided by Vite, usually:

```text
http://localhost:5173
```

### Create a production build

```bash
npm run build
```

The production-ready application files are generated inside the `dist/` directory.

## 6. Docker Configuration

### Dockerfile

The project uses Nginx Alpine to serve the production React application.

```dockerfile
FROM nginx:alpine

COPY dist/ /usr/share/nginx/html/

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

### Explanation

| Instruction | Purpose                                                  |
| ----------- | -------------------------------------------------------- |
| FROM        | Uses Nginx Alpine as the base image                      |
| COPY        | Copies React production files into Nginx's web directory |
| EXPOSE      | Documents the container's HTTP port                      |
| CMD         | Starts Nginx in the foreground                           |

### Build the Docker image

```bash
docker build -t taskflow-app:latest .
```

### Run the container locally

```bash
docker run -d -p 5000:80 --name taskflow-container taskflow-app:latest
```

Access:

```text
http://localhost:5000
```

### Stop the container

```bash
docker stop taskflow-container
```

### Remove the container

```bash
docker rm taskflow-container
```

## 7. Jenkins CI/CD Pipeline

Jenkins automates the application build, Docker image creation and Docker Hub publishing process.

### Jenkins Job

```text
TaskFlow-React-CI-CD
```

### Pipeline Stages

| Stage                   | Description                                      |
| ----------------------- | ------------------------------------------------ |
| Checkout                | Retrieves source code from GitHub                |
| Install Dependencies    | Runs `npm ci`                                    |
| Build                   | Runs `npm run build`                             |
| Archive Build           | Archives `dist/**` in Jenkins                    |
| Verify Docker           | Checks Docker CLI and Docker Engine connectivity |
| Docker Build            | Builds the application image                     |
| Docker Hub Login & Push | Authenticates and pushes the image               |

### Jenkinsfile

```groovy
pipeline {
    agent {
        label 'windows'
    }

    stages {
        stage('Checkout') {
            steps {
                echo 'Getting TaskFlow source code'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing npm dependencies'
                bat 'npm ci'
            }
        }

        stage('Build') {
            steps {
                echo 'Building React application'
                bat 'npm run build'
            }
        }

        stage('Archive Build') {
            steps {
                archiveArtifacts artifacts: 'dist/**',
                                 fingerprint: true
            }
        }

        stage('Verify Docker') {
            steps {
                bat 'where docker'
                bat 'docker --version'
                bat 'docker info'
            }
        }

        stage('Docker Build') {
            steps {
                echo 'Building Docker image'
                bat 'docker build -t karthick61201/taskflow-app:latest .'
            }
        }

        stage('Docker Hub Login & Push') {
            steps {
                script {
                    withEnv(['DOCKER_HOST=npipe:////./pipe/dockerDesktopLinuxEngine']) {
                        docker.withRegistry(
                            'https://index.docker.io/v1/',
                            'dockerhub-credentials'
                        ) {
                            def appImage = docker.image(
                                'karthick61201/taskflow-app:latest'
                            )

                            appImage.push()
                        }
                    }
                }
            }
        }
    }
}
```

### Jenkins Credentials

Docker Hub authentication is managed using Jenkins Credentials.

Credential ID:

```text
dockerhub-credentials
```

Credential type:

```text
Username with password
```

The Docker Pipeline plugin uses this credential through `docker.withRegistry()`.

**Important:** Never store Docker Hub passwords or access tokens directly in the Jenkinsfile or GitHub repository.

## 8. Docker Hub Integration

Docker Hub repository:

```text
karthick61201/taskflow-app
```

Image tag:

```text
latest
```

Full image name:

```text
karthick61201/taskflow-app:latest
```

### Manual Docker commands

Build:

```bash
docker build -t karthick61201/taskflow-app:latest .
```

Push:

```bash
docker push karthick61201/taskflow-app:latest
```

Pull:

```bash
docker pull karthick61201/taskflow-app:latest
```

Docker Hub repository:

[https://hub.docker.com/repository/docker/karthick61201/taskflow-app](https://hub.docker.com/repository/docker/karthick61201/taskflow-app)

## 9. AWS EC2 Deployment

**Deployment Status: COMPLETED**

The TaskFlow React application was deployed on an AWS EC2 Ubuntu instance using Docker.

### Deployment Architecture

```text
Jenkins CI/CD Pipeline
        |
        v
Docker Hub
        |
        v
AWS EC2 (Amazon Linux)
        |
        v
Docker Container
        |
        v
Nginx Web Server
        |
        v
TaskFlow React Application
```

### Deployment Details

| Component         | Configuration                       |
| ----------------- | ----------------------------------- |
| Cloud Provider    | AWS                                 |
| Compute Service   | Amazon EC2                          |
| Operating System  | Amazon Linux Server                 |
| Container Runtime | Docker                              |
| Web Server        | Nginx Alpine                        |
| Container Image   | `karthick61201/taskflow-app:latest` |
| Application Port  | 5000                                |
| Container Port    | 80                                  |
| Deployment Status | Completed                           |

### Deployment Activities Completed

- Provisioned an AWS EC2 Amazon Linux instance.
- Configured the required security group and application access.
- Installed and configured Docker.
- Pulled the TaskFlow Docker image from Docker Hub.
- Created and started the application container.
- Verified the running container.
- Accessed the TaskFlow application through the EC2 public IP address.

### Application Access

```text
http://YOUR_EC2_PUBLIC_IP:5000
```

Replace `YOUR_EC2_PUBLIC_IP` with the public IP address of the EC2 instance.

**Result:** The TaskFlow React application was successfully deployed and accessed through the AWS EC2 instance.

## 10. Troubleshooting and Issues Faced

This section documents practical issues encountered during project implementation.

### Issue 1: Docker Engine connection from Jenkins

**Problem:** Jenkins initially attempted to connect to a different Docker endpoint than the one used by the interactive Windows PowerShell session.

**Solution:** Explicitly configured the Docker Desktop Linux Engine endpoint:

```groovy
withEnv(['DOCKER_HOST=npipe:////./pipe/dockerDesktopLinuxEngine'])
```

This allows Docker operations inside that environment block to use the specified endpoint.

### Issue 2: Docker Hub authentication failure

**Problem:** The initial PowerShell-based Docker Hub authentication attempts returned:

```text
unauthorized: incorrect username or password
```

**Investigation:** Verified the Jenkins credential, compared the credential fingerprint with the manually tested token, and tested Docker authentication separately.

**Solution:** Installed the Jenkins Docker Pipeline plugin and used:

```groovy
docker.withRegistry(
    'https://index.docker.io/v1/',
    'dockerhub-credentials'
)
```

The Jenkins pipeline subsequently authenticated and pushed the image successfully.

### Issue 3: Docker image naming and tagging

**Problem:** The locally built image initially used:

```text
taskflow-app:latest
```

**Solution:** Used the complete Docker Hub image name during the build:

```bash
docker build -t karthick61201/taskflow-app:latest .
```

This allowed the image to be pushed to the intended Docker Hub repository without a separate tagging operation.

### Issue 4: Nginx default welcome page

**Problem:** Running an image based only on the Nginx base image displayed the default Nginx welcome page.

**Cause:** The React production build files were not copied into the Nginx document root.

**Solution:** Added the following instruction to the Dockerfile:

```dockerfile
COPY dist/ /usr/share/nginx/html/
```

This copies the generated React application into Nginx's web directory.

### Issue 5: Jenkins pipeline syntax error

**Problem:** An incorrectly formatted Jenkinsfile caused a Groovy compilation error.

**Solution:** Corrected the `docker.withRegistry()` method call and its surrounding block structure.

**Lesson learned:** Validate Jenkinsfile syntax and inspect the Jenkins Console Output before changing working pipeline stages.

## 11. Project Results

The following results have been achieved during implementation:

- React application built successfully using Vite.
- Production build generated in the `dist/` directory.
- Application containerized using Docker and Nginx Alpine.
- Jenkins pipeline created with seven stages.
- Jenkins Docker Pipeline plugin integrated.
- Docker Hub authentication completed successfully.
- Docker image pushed to Docker Hub.
- TaskFlow application deployed on AWS EC2.

Reported successful Docker Hub image:

```text
karthick61201/taskflow-app:latest
```

## 12. Future Enhancements

- Integrate Jenkins API with the React dashboard for live build information.
- Automate deployment to AWS EC2 after a successful Docker image push.
- Introduce unique Docker image tags using Jenkins build numbers.
- Configure application monitoring using Prometheus and Grafana.
- Configure notifications for pipeline failures.
- Implement HTTPS using a reverse proxy.

## 13. Original Template Information

This project was initially created using the React + Vite template.

The template provides a minimal setup to get React working in Vite with Hot Module Replacement (HMR) and ESLint rules.

Two official React plugins are available:

- `@vitejs/plugin-react` uses Oxc.
- `@vitejs/plugin-react-swc` uses SWC.

### React Compiler

The React Compiler is not enabled on this template because of its impact on development and build performance.

To add it, refer to the [React Compiler installation documentation](https://react.dev/learn/react-compiler/installation).

### Expanding the ESLint configuration

For production applications, TypeScript with type-aware lint rules is recommended.

Refer to the [React TypeScript Vite template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) and [typescript-eslint documentation](https://typescript-eslint.io).

---

## Author

**TaskFlow – DevOps CI/CD Project**

Technologies: React | Vite | Jenkins | Docker | Docker Hub | AWS EC2
