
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
                bat 'docker build -t taskflow-app:latest .'
            }
        }

        stage('Docker Hub Login')
        {
            steps
            {
                withCredentials([usernamePassword(
                credentialsId: 'dockerhub-credentials',
                usernameVariable: 'DOCKER_USER',
                passwordVariable: 'DOCKER_PASS'
                )])
                {
                    powershell '''
                        $token = $env:DOCKER_PASS.Trim()
                        $bytes = [System.Text.Encoding]::UTF8.GetBytes($token)

                        Write-Output "Username: $env:DOCKER_USER"
                        Write-Output "Token present: $($token.Length -gt 0)"
                        Write-Output "Token has surrounding whitespace: $($token.Length -ne $env:DOCKER_PASS.Length)"
                        Write-Output "UTF8 byte count: $($bytes.Length)"
                    '''
                }
            }
        }
    }
}
