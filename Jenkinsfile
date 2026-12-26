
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
                        $dockerPath = (Get-Command docker.exe).Source

                        $env:DOCKER_HOST = "npipe:////./pipe/dockerDesktopLinuxEngine"

                        # Temporary credential diagnostics
                        $raw = $env:DOCKER_PASS
                        $trimmed = $raw.Trim()

                        $bytes = [System.Text.Encoding]::UTF8.GetBytes($raw)

                        $sha = [System.Security.Cryptography.SHA256]::Create()

                        $hash = [BitConverter]::ToString($sha.ComputeHash($bytes)).Replace("-", "")

                        Write-Output "Jenkins PAT SHA256: $hash"

                        Write-Output "Docker username: $env:DOCKER_USER"
                        Write-Output "Password retrieved: $([bool]$raw)"
                        Write-Output "Password length: $($raw.Length)"
                        Write-Output "Leading/trailing whitespace: $($raw.Length -ne $trimmed.Length)"

                        Write-Output "Docker executable: $dockerPath"
                        Write-Output "Docker config environment: $env:DOCKER_CONFIG"
                        Write-Output "Jenkins user: $env:USERNAME"

                        & $dockerPath context ls
                        & $dockerPath info

                        Write-Output "Docker host: $env:DOCKER_HOST"
                        Write-Output "Docker config path: $env:USERPROFILE/.docker/config.json"
                        Test-Path "$env:USERPROFILE/.docker/config.json"

                        $psi = New-Object System.Diagnostics.ProcessStartInfo
                        $psi.FileName = $dockerPath
                        $psi.Arguments = "login --username $env:DOCKER_USER --password-stdin"
                        $psi.UseShellExecute = $false
                        $psi.RedirectStandardInput = $true
                        $psi.RedirectStandardOutput = $true
                        $psi.RedirectStandardError = $true

                        $process = New-Object System.Diagnostics.Process
                        $process.StartInfo = $psi
                        $process.Start() | Out-Null

                        $stdoutTask = $process.StandardOutput.ReadToEndAsync()
                        $stderrTask = $process.StandardError.ReadToEndAsync()

                        $secret = $env:DOCKER_PASS.Trim()
                        $bytes = [System.Text.Encoding]::UTF8.GetBytes($secret + "`n")

                        $process.StandardInput.BaseStream.Write($bytes, 0, $bytes.Length)
                        $process.StandardInput.BaseStream.Flush()
                        $process.StandardInput.Close()

                        $process.WaitForExit()

                        Write-Output $stdoutTask.Result
                        Write-Output $stderrTask.Result

                        if ($process.ExitCode -ne 0) 
                        {
                            throw "Docker Hub login failed"
                        }
                    '''
                }
            }
        }
    }
}
