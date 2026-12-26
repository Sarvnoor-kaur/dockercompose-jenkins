pipeline {
    agent any

    // Install Docker and Trivy on the Windows Jenkins agent and add them to PATH.
    // Gitleaks is called using the explicit path below.
    // In Jenkins, configure a SonarQube server named "SonarQubeServer" at
    // http://localhost:9000, save its token as a Jenkins credential, and add a
    // SonarScanner tool named "SonarScanner".
    environment {
        BACKEND_IMAGE = 'sarvnoorkaur/backend-app:latest'
        FRONTEND_IMAGE = 'sarvnoorkaur/frontend-app:latest'
        GITLEAKS_PATH = 'C:\\Users\\sarvn\\AppData\\Local\\Microsoft\\WinGet\\Packages\\Gitleaks.Gitleaks_Microsoft.Winget.Source_8wekyb3d8bbwe\\gitleaks.exe'
    }

    stages {
        stage('Checkout') {
            steps {
                // Check out the same repository and branch as the existing pipeline.
                git branch: 'main',
                    url: 'https://github.com/Sarvnoor-kaur/dockercompose-jenkins.git'
            }
        }

        stage('Scan for Secrets') {
            steps {
                // Fail the build if Gitleaks finds a secret; redact values in its report.
                bat '"%GITLEAKS_PATH%" detect --source . --redact --report-format json --report-path gitleaks-report.json --exit-code 1'
            }
        }

        stage('SonarQube Analysis') {
            steps {
                // The scanner reads sonar-project.properties and gets its server token
                // from the SonarQube server configuration in Jenkins.
                script {
                    def scannerHome = tool 'SonarScanner'
                    withSonarQubeEnv('SonarQubeServer') {
                        bat "\"${scannerHome}\\bin\\sonar-scanner.bat\""
                    }
                }
            }
        }

        stage('Build Docker Images') {
            steps {
                // Build both application images before scanning them.
                bat 'docker build -t %BACKEND_IMAGE% backend'
                bat 'docker build -t %FRONTEND_IMAGE% frontend'
            }
        }

        stage('Scan Docker Images') {
            steps {
                script {
                    // Save a JSON report for each image, then fail if either has
                    // an unfixed or fixed HIGH/CRITICAL vulnerability.
                    def backendScan = bat(
                        returnStatus: true,
                        script: 'trivy image --severity HIGH,CRITICAL --format json --output backend-trivy-report.json --no-progress --exit-code 1 %BACKEND_IMAGE%'
                    )
                    def frontendScan = bat(
                        returnStatus: true,
                        script: 'trivy image --severity HIGH,CRITICAL --format json --output frontend-trivy-report.json --no-progress --exit-code 1 %FRONTEND_IMAGE%'
                    )

                    if (backendScan != 0 || frontendScan != 0) {
                        error('Trivy found a HIGH or CRITICAL vulnerability, or a scan failed. See the archived reports.')
                    }
                }
            }
        }

        stage('Push Images') {
            steps {
                // Keep Docker Hub credentials in Jenkins; do not put passwords in this file.
                withCredentials([
                    usernamePassword(
                        credentialsId: 'dockerhub',
                        usernameVariable: 'DOCKER_USER',
                        passwordVariable: 'DOCKER_PASS'
                    )
                ]) {
                    // Pass the password over stdin, push both images, and log out.
                    bat '''
                    @echo off
                    powershell -NoProfile -NonInteractive -Command "$env:DOCKER_PASS | docker login --username $env:DOCKER_USER --password-stdin"
                    if errorlevel 1 exit /b 1
                    docker push %BACKEND_IMAGE% || goto :push_failed
                    docker push %FRONTEND_IMAGE% || goto :push_failed
                    docker logout
                    exit /b 0
                    :push_failed
                    docker logout
                    exit /b 1
                    '''
                }
            }
        }
    }

    post {
        always {
            // Keep scan reports available as Jenkins build artifacts, even on failure.
            archiveArtifacts(
                artifacts: 'gitleaks-report.json, backend-trivy-report.json, frontend-trivy-report.json',
                allowEmptyArchive: true
            )
        }
        success {
            echo 'Security scans passed and both Docker images were pushed.'
        }
        failure {
            echo 'Pipeline failed. Check the stage output and any archived security reports.'
        }
    }
}
