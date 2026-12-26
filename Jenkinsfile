
pipeline 
{
    agent
    {
        label 'windows'
    }

    stages 
    {

        stage('Checkout') 
        {
            steps {
                echo 'Getting TaskFlow source code'
                checkout scm
            }
        }

        stage('Install Dependencies') 
        {
            steps {
                echo 'Installing npm dependencies'
                bat 'npm ci'
            }
        }

        stage('Build') 
        {
            steps {
                echo 'Building React application'
                bat 'npm run build'
            }
        }

        stage('Archive Build') 
        {
            steps {
                archiveArtifacts artifacts: 'dist/**',
                                 fingerprint: true
            }
        }
        
        stage('Verify Docker')
        {
            steps
            {
                bat 'where docker'
                bat 'docker --version'
                bat 'docker info'
            }
        }

        stage('Docker Build')
        {
            steps
            {
                echo 'Building Docker image'
                bat 'docker build -t karthick61201/taskflow-app:latest .'
            }
        }

        stage('Docker Hub Login & Push')
        {
            steps
            {
                script
                {
                    withEnv(['DOCKER_HOST=npipe:////./pipe/dockerDesktopLinuxEngine'])
                    {
                        docker.withRegistry
                        (
                            'https://index.docker.io/v1/',
                            'dockerhub-credentials'
                        )
                        {
                            def appImage = docker.image('karthick61201/taskflow-app:latest')
                            appImage.push()
                        }
                    }
                }
            }
        }
        
    }
}
