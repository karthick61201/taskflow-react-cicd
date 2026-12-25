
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
                    $psi = New-Object System.Diagnostics.ProcessStartInfo
                    $psi.FileName = "docker"
                    $psi.Arguments = "login -u $env:DOCKER_USER --password-stdin"
                    $psi.RedirectStandardInput = $true
                    $psi.RedirectStandardOutput = $true
                    $psi.RedirectStandardError = $true
                    $psi.UseShellExecute = $false

                    $process = New-Object System.Diagnostics.Process
                    $process.StartInfo = $psi

                    $process.Start() | Out-Null
                    $process.StandardInput.WriteLine($env:DOCKER_PASS)
                    $process.StandardInput.Close()

                    $output = $process.StandardOutput.ReadToEnd()
                    $errorOutput = $process.StandardError.ReadToEnd()

                    $process.WaitForExit()

                    Write-Output $output

                    if ($process.ExitCode -ne 0) 
                    {
                        Write-Error $errorOutput
                        exit $process.ExitCode
                  }
            '''
                 }
            }
        }
    }
}
