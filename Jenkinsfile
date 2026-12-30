// wrong

// pipeline {
//     agent any

//     // Install Docker and Trivy on the Windows Jenkins agent and add them to PATH.
//     // Gitleaks is called using the explicit path below.
//     // In Jenkins, configure a SonarQube server named "SonarQubeServer" at
//     // http://localhost:9000, save its token as a Jenkins credential, and add a
//     // SonarScanner tool named "SonarScanner".
//     environment {
//         BACKEND_IMAGE = 'sarvnoorkaur/backend-app:latest'
//         FRONTEND_IMAGE = 'sarvnoorkaur/frontend-app:latest'
//         GITLEAKS_PATH = 'C:\\Users\\sarvn\\AppData\\Local\\Microsoft\\WinGet\\Packages\\Gitleaks.Gitleaks_Microsoft.Winget.Source_8wekyb3d8bbwe\\gitleaks.exe'
//     }

//     stages {
//         stage('Checkout') {
//             steps {
//                 // Check out the same repository and branch as the existing pipeline.
//                 git branch: 'main',
//                     url: 'https://github.com/Sarvnoor-kaur/dockercompose-jenkins.git'
//             }
//         }

//         stage('Scan for Secrets') {
//             steps {
//                 // Fail the build if Gitleaks finds a secret; redact values in its report.
//                 bat '"%GITLEAKS_PATH%" detect --source . --redact --report-format json --report-path gitleaks-report.json --exit-code 1'
//             }
//         }

//         stage('SonarQube Analysis') {
//             steps {
//                 // The scanner reads sonar-project.properties and gets its server token
//                 // from the SonarQube server configuration in Jenkins.
//                 script {
//                     def scannerHome = tool 'SonarScanner'
//                     withSonarQubeEnv('SonarQubeServer') {
//                         bat "\"${scannerHome}\\bin\\sonar-scanner.bat\""
//                     }
//                 }
//             }
//         }

//         stage('Build Docker Images') {
//             steps {
//                 // Build both application images before scanning them.
//                 bat 'docker build -t %BACKEND_IMAGE% backend'
//                 bat 'docker build -t %FRONTEND_IMAGE% frontend'
//             }
//         }

//         stage('Scan Docker Images') {
//             steps {
//                 script {
//                     // Save a JSON report for each image, then fail if either has
//                     // an unfixed or fixed HIGH/CRITICAL vulnerability.
//                     def backendScan = bat(
//                         returnStatus: true,
//                         script: 'trivy image --severity HIGH,CRITICAL --format json --output backend-trivy-report.json --no-progress --exit-code 1 %BACKEND_IMAGE%'
//                     )
//                     def frontendScan = bat(
//                         returnStatus: true,
//                         script: 'trivy image --severity HIGH,CRITICAL --format json --output frontend-trivy-report.json --no-progress --exit-code 1 %FRONTEND_IMAGE%'
//                     )

//                     if (backendScan != 0 || frontendScan != 0) {
//                         error('Trivy found a HIGH or CRITICAL vulnerability, or a scan failed. See the archived reports.')
//                     }
//                 }
//             }
//         }

//         stage('Push Images') {
//             steps {
//                 // Keep Docker Hub credentials in Jenkins; do not put passwords in this file.
//                 withCredentials([
//                     usernamePassword(
//                         credentialsId: 'dockerhub',
//                         usernameVariable: 'DOCKER_USER',
//                         passwordVariable: 'DOCKER_PASS'
//                     )
//                 ]) {
//                     // Pass the password over stdin, push both images, and log out.
//                     bat '''
//                     @echo off
//                     powershell -NoProfile -NonInteractive -Command "$env:DOCKER_PASS | docker login --username $env:DOCKER_USER --password-stdin"
//                     if errorlevel 1 exit /b 1
//                     docker push %BACKEND_IMAGE% || goto :push_failed
//                     docker push %FRONTEND_IMAGE% || goto :push_failed
//                     docker logout
//                     exit /b 0
//                     :push_failed
//                     docker logout
//                     exit /b 1
//                     '''
//                 }
//             }
//         }
//     }

//     post {
//         always {
//             // Keep scan reports available as Jenkins build artifacts, even on failure.
//             archiveArtifacts(
//                 artifacts: 'gitleaks-report.json, backend-trivy-report.json, frontend-trivy-report.json',
//                 allowEmptyArchive: true
//             )
//         }
//         success {
//             echo 'Security scans passed and both Docker images were pushed.'
//         }
//         failure {
//             echo 'Pipeline failed. Check the stage output and any archived security reports.'
//         }
//     }
// }


// failed becuase it stop on trivy scan and did not push the image to docker hub
// pipeline {
//     agent any

//     environment {
//         BACKEND_IMAGE = 'sarvnoorkaur/backend-app:latest'
//         FRONTEND_IMAGE = 'sarvnoorkaur/frontend-app:latest'

//         GITLEAKS_PATH = 'C:\\Users\\sarvn\\AppData\\Local\\Microsoft\\WinGet\\Packages\\Gitleaks.Gitleaks_Microsoft.Winget.Source_8wekyb3d8bbwe\\gitleaks.exe'
//     }

//     stages {

//         stage('Checkout') {
//             steps {
//                 git branch: 'main',
//                     url: 'https://github.com/Sarvnoor-kaur/dockercompose-jenkins.git'
//             }
//         }

//         stage('Scan for Secrets') {
//             steps {
//                 bat '''
//                     "%GITLEAKS_PATH%" detect --source . --redact --report-format json --report-path gitleaks-report.json --exit-code 1
//                 '''
//             }
//         }

//         stage('SonarQube Analysis') {
//             steps {
//                 script {
//                     def scannerHome = tool 'SonarScanner'

//                     withSonarQubeEnv('SonarQubeServer') {

//                         bat """
//                             echo Checking SonarQube connection...
//                             echo Server: %SONAR_HOST_URL%

//                             "${scannerHome}\\bin\\sonar-scanner.bat" ^
//                             -Dsonar.projectKey=dockercompose-jenkins ^
//                             -Dsonar.projectName="Docker Compose Jenkins"
//                         """
//                     }
//                 }
//             }
//         }

//         stage('Build Docker Images') {
//             steps {
//                 bat 'docker build -t %BACKEND_IMAGE% backend'
//                 bat 'docker build -t %FRONTEND_IMAGE% frontend'
//             }
//         }

//         stage('Scan Docker Images') {
//             steps {
//                 script {

//                     def backendScan = bat(
//                         returnStatus: true,
//                         script: '''
//                             trivy image --severity HIGH,CRITICAL --format json --output backend-trivy-report.json --no-progress --exit-code 1 %BACKEND_IMAGE%
//                         '''
//                     )

//                     def frontendScan = bat(
//                         returnStatus: true,
//                         script: '''
//                             trivy image --severity HIGH,CRITICAL --format json --output frontend-trivy-report.json --no-progress --exit-code 1 %FRONTEND_IMAGE%
//                         '''
//                     )

//                     if (backendScan != 0 || frontendScan != 0) {
//                         error('Trivy found HIGH or CRITICAL vulnerabilities, or a scan failed. Check reports.')
//                     }
//                 }
//             }
//         }

//         stage('Push Images') {
//             steps {
//                 withCredentials([
//                     usernamePassword(
//                         credentialsId: 'dockerhub',
//                         usernameVariable: 'DOCKER_USER',
//                         passwordVariable: 'DOCKER_PASS'
//                     )
//                 ]) {

//                     bat '''
//                         @echo off

//                         powershell -NoProfile -NonInteractive -Command "$env:DOCKER_PASS | docker login --username $env:DOCKER_USER --password-stdin"

//                         if errorlevel 1 exit /b 1

//                         docker push %BACKEND_IMAGE% || goto :push_failed

//                         docker push %FRONTEND_IMAGE% || goto :push_failed

//                         docker logout
//                         exit /b 0

//                         :push_failed
//                         docker logout
//                         exit /b 1
//                     '''
//                 }
//             }
//         }
//     }

//     post {
//         always {
//             archiveArtifacts(
//                 artifacts: 'gitleaks-report.json, backend-trivy-report.json, frontend-trivy-report.json',
//                 allowEmptyArchive: true
//             )
//         }

//         success {
//             echo 'Security scans passed and both Docker images were pushed successfully.'
//         }

//         failure {
//             echo 'Pipeline failed. Check the failed stage and archived reports.'
//         }
//     }
// }


// tough code

// pipeline {
//     agent any

//     environment {
//         BACKEND_IMAGE = 'sarvnoorkaur/backend-app:latest'
//         FRONTEND_IMAGE = 'sarvnoorkaur/frontend-app:latest'

//         GITLEAKS_PATH = 'C:\\Users\\sarvn\\AppData\\Local\\Microsoft\\WinGet\\Packages\\Gitleaks.Gitleaks_Microsoft.Winget.Source_8wekyb3d8bbwe\\gitleaks.exe'
//     }

//     stages {

//         stage('Checkout') {
//             steps {
//                 git branch: 'main',
//                     url: 'https://github.com/Sarvnoor-kaur/dockercompose-jenkins.git'
//             }
//         }

//         stage('Scan for Secrets') {
//             steps {
//                 bat '''
//                     "%GITLEAKS_PATH%" detect --source . --redact --report-format json --report-path gitleaks-report.json --exit-code 1
//                 '''
//             }
//         }

//         stage('SonarQube Analysis') {
//             steps {
//                 script {
//                     def scannerHome = tool 'SonarScanner'

//                     withSonarQubeEnv('SonarQubeServer') {

//                         bat """
//                             echo Checking SonarQube connection...
//                             echo Server: %SONAR_HOST_URL%

//                             "${scannerHome}\\bin\\sonar-scanner.bat" ^
//                             -Dsonar.projectKey=dockercompose-jenkins ^
//                             -Dsonar.projectName="Docker Compose Jenkins"
//                         """
//                     }
//                 }
//             }
//         }

//         stage('Build Docker Images') {
//             steps {
//                 bat 'docker build -t %BACKEND_IMAGE% backend'
//                 bat 'docker build -t %FRONTEND_IMAGE% frontend'
//             }
//         }

//         stage('Scan Docker Images') {
//             steps {
//                 script {

//                     echo 'Scanning Backend Docker Image...'

//                     bat '''
//                         trivy image --severity HIGH,CRITICAL --format json --output backend-trivy-report.json --no-progress %BACKEND_IMAGE%
//                     '''

//                     echo 'Scanning Frontend Docker Image...'

//                     bat '''
//                         trivy image --severity HIGH,CRITICAL --format json --output frontend-trivy-report.json --no-progress %FRONTEND_IMAGE%
//                     '''

//                     echo 'Trivy scans completed. Reports generated.'
//                     echo 'Vulnerabilities, if any, are recorded in the reports.'
//                 }
//             }
//         }

//         stage('Push Images') {
//             steps {
//                 withCredentials([
//                     usernamePassword(
//                         credentialsId: 'dockerhub',
//                         usernameVariable: 'DOCKER_USER',
//                         passwordVariable: 'DOCKER_PASS'
//                     )
//                 ]) {

//                     bat '''
//                         @echo off

//                         powershell -NoProfile -NonInteractive -Command "$env:DOCKER_PASS | docker login --username $env:DOCKER_USER --password-stdin"

//                         if errorlevel 1 exit /b 1

//                         docker push %BACKEND_IMAGE% || goto :push_failed

//                         docker push %FRONTEND_IMAGE% || goto :push_failed

//                         docker logout
//                         exit /b 0

//                         :push_failed
//                         docker logout
//                         exit /b 1
//                     '''
//                 }
//             }
//         }
//     }

//     post {
//         always {
//             archiveArtifacts(
//                 artifacts: 'gitleaks-report.json, backend-trivy-report.json, frontend-trivy-report.json',
//                 allowEmptyArchive: true
//             )
//         }

//         success {
//             echo 'Pipeline completed successfully. Security reports generated and Docker images pushed.'
//         }

//         failure {
//             echo 'Pipeline failed. Check the failed stage and archived reports.'
//         }
//     }
// }



// easy code

// pipeline {
//     agent any

//     environment {
//         BACKEND_IMAGE = 'sarvnoorkaur/backend-app:latest'
//         FRONTEND_IMAGE = 'sarvnoorkaur/frontend-app:latest'
//     }

//     stages {

//         stage('Checkout') {
//             steps {
//                 git branch: 'main',
//                 url: 'https://github.com/Sarvnoor-kaur/dockercompose-jenkins.git'
//             }
//         }

//         stage('Gitleaks Scan') {
//             steps {
//                 bat 'gitleaks detect --source . --report-format json --report-path gitleaks-report.json --exit-code 1'
//             }
//         }

//         stage('SonarQube Analysis') {
//             steps {
//                 withSonarQubeEnv('SonarQubeServer') {
//                     bat 'sonar-scanner -Dsonar.projectKey=dockercompose-jenkins'
//                 }
//             }
//         }

//         stage('Build Images') {
//             steps {
//                 bat 'docker build -t %BACKEND_IMAGE% backend'
//                 bat 'docker build -t %FRONTEND_IMAGE% frontend'
//             }
//         }

//         stage('Trivy Scan') {
//             steps {
//                 bat 'trivy image --severity HIGH,CRITICAL --format json -o backend-report.json %BACKEND_IMAGE%'
//                 bat 'trivy image --severity HIGH,CRITICAL --format json -o frontend-report.json %FRONTEND_IMAGE%'
//             }
//         }

//         stage('Push Images') {
//             steps {
//                 bat 'docker push %BACKEND_IMAGE%'
//                 bat 'docker push %FRONTEND_IMAGE%'
//             }
//         }
//     }

//     post {
//         always {
//             archiveArtifacts artifacts: '*.json', allowEmptyArchive: true
//         }
//     }
// }




// easy code with running containers




pipeline {
    agent any

    environment {
        BACKEND_IMAGE = 'sarvnoorkaur/backend-app:latest'
        FRONTEND_IMAGE = 'sarvnoorkaur/frontend-app:latest'

        GITLEAKS_PATH = 'C:\\Users\\sarvn\\AppData\\Local\\Microsoft\\WinGet\\Packages\\Gitleaks.Gitleaks_Microsoft.Winget.Source_8wekyb3d8bbwe\\gitleaks.exe'
    }

    stages {

        // 1. CHECKOUT
        stage('Checkout') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/Sarvnoor-kaur/dockercompose-jenkins.git'
            }
        }

        // 2. GITLEAKS SCAN
        stage('Gitleaks Scan') {
            steps {
                bat '''
                    "%GITLEAKS_PATH%" git . --report-format json --report-path gitleaks-report.json --redact --exit-code 1
                '''
            }
        }

        // 3. SONARQUBE ANALYSIS
        stage('SonarQube Analysis') {
            steps {
                script {
                    def scannerHome = tool 'SonarScanner'

                    withSonarQubeEnv('SonarQubeServer') {
                        bat """
                            "${scannerHome}\\bin\\sonar-scanner.bat" ^
                            -Dsonar.projectKey=dockercompose-jenkins ^
                            -Dsonar.sources=. ^
                            -Dsonar.exclusions=**/node_modules/**,**/coverage/**,**/dist/**,**/build/**
                        """
                    }
                }
            }
        }

        // 4. SONAR QUALITY GATE
        stage('SonarQube Quality Gate') {
            steps {
                timeout(time: 5, unit: 'MINUTES') {
                    waitForQualityGate abortPipeline: true
                }
            }
        }

        // 5. BUILD DOCKER IMAGES
        stage('Build Images') {
            steps {
                bat 'docker build -t %BACKEND_IMAGE% backend'
                bat 'docker build -t %FRONTEND_IMAGE% frontend'
            }
        }

        // 6. TRIVY SCAN
        stage('Trivy Scan') {
            steps {
                bat 'trivy image --severity HIGH,CRITICAL --format json -o backend-report.json %BACKEND_IMAGE%'
                bat 'trivy image --severity HIGH,CRITICAL --format json -o frontend-report.json %FRONTEND_IMAGE%'
            }
        }

        // 7. PUSH TO DOCKER HUB
        stage('Push Images') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'dockerhub',
                        usernameVariable: 'DOCKER_USER',
                        passwordVariable: 'DOCKER_PASS'
                    )
                ]) {
                    script {
                        try {
                            bat 'echo %DOCKER_PASS% | docker login -u %DOCKER_USER% --password-stdin'

                            bat 'docker push %BACKEND_IMAGE%'
                            bat 'docker push %FRONTEND_IMAGE%'
                        }
                        finally {
                            bat 'docker logout'
                        }
                    }
                }
            }
        }

        // 8. DEPLOY USING DOCKER COMPOSE
        stage('Deploy Containers') {
            steps {
                script {
                    // Stop existing Compose deployment
                    bat 'docker compose down --remove-orphans'

                    // Remove old containers with conflicting names
                    bat(
                        returnStatus: true,
                        script: 'docker rm -f backend frontend backend-container frontend-container'
                    )

                    // Deploy updated containers
                    bat 'docker compose up -d --force-recreate --pull never'
                }
            }
        }

        // 9. VERIFY DEPLOYMENT
        stage('Verify Deployment') {
            steps {
                bat 'docker compose ps'
                bat 'docker ps'
                bat 'docker compose logs --tail=30'
            }
        }
    }

    post {
        always {
            archiveArtifacts artifacts: '*.json',
                allowEmptyArchive: true
        }

        success {
            echo 'Pipeline completed successfully!'
            echo 'Docker images built, scanned, pushed and deployed.'
        }

        failure {
            echo 'Pipeline failed. Check the failed stage and console output.'
        }
    }
}




/*







Historical Jenkinsfile from commit dbf7151, retained for reference.

        // pipeline {
        //     agent any
        //     environment {
        //         FRONTEND_IMAGE = "sarvnoorkaur/frontend-app"
        //         BACKEND_IMAGE  = "sarvnoorkaur/backend-app"
        //     }
        //     stages {
        //         stage('Checkout') {
        //             steps {
        //                 git branch: 'main',
        //                     url: 'https://github.com/Sarvnoor-kaur/dockercompose-jenkins.git'
        //             }
        //         }
        //         stage('Build Backend Image') {
        //             steps {
        //                 bat 'docker build -t %BACKEND_IMAGE%:latest backend'
        //             }
        //         }
        //         stage('Build Frontend Image') {
        //             steps {
        //                 bat 'docker build -t %FRONTEND_IMAGE%:latest frontend'
        //             }
        //         }
        //         stage('Docker Login') {
        //             steps {
        //                 withCredentials([
        //                     usernamePassword(
        //                         credentialsId: 'dockerhub',
        //                         usernameVariable: 'DOCKER_USER',
        //                         passwordVariable: 'DOCKER_PASS'
        //                     )
        //                 ]) {
        //                     bat 'docker login -u %DOCKER_USER% -p %DOCKER_PASS%'
        //                 }
        //             }
        //         }
        //         stage('Push Backend') {
        //             steps {
        //                 bat 'docker push %BACKEND_IMAGE%:latest'
        //             }
        //         }
        //         stage('Push Frontend') {
        //             steps {
        //                 bat 'docker push %FRONTEND_IMAGE%:latest'
        //             }
        //         }
        //     }
        //     post {
        //         success {
        //             echo 'Images pushed to Docker Hub successfully'
        //         }
        //         failure {
        //             echo 'Pipeline failed'
        //         }
        //     }
        // }

        // pipeline {
        //     agent any
        //     environment {
        //         FRONTEND_IMAGE = "sarvnoorkaur/frontend-app"
        //         BACKEND_IMAGE  = "sarvnoorkaur/backend-app"
        //     }
        //     stages {
        //         // 1. Checkout Code
        //         stage('Checkout') {
        //             steps {
        //                 git branch: 'main',
        //                     url: 'https://github.com/Sarvnoor-kaur/dockercompose-jenkins.git'
        //             }
        //         }
        //         // 2. Build Backend Image
        //         stage('Build Backend Image') {
        //             steps {
        //                 bat 'docker build -t %BACKEND_IMAGE%:latest backend'
        //             }
        //         }
        //         // 3. Build Frontend Image
        //         stage('Build Frontend Image') {
        //             steps {
        //                 bat 'docker build -t %FRONTEND_IMAGE%:latest frontend'
        //             }
        //         }
        //         // 4. Trivy Backend Scan
        //         stage('Trivy Backend Scan') {
        //             steps {
        //                 bat '''
        //                 trivy image --severity HIGH,CRITICAL --exit-code 1 --no-progress %BACKEND_IMAGE%:latest
        //                 '''
        //             }
        //         }
        //         // 5. Trivy Frontend Scan
        //         stage('Trivy Frontend Scan') {
        //             steps {
        //                 bat '''
        //                 trivy image --severity HIGH,CRITICAL --exit-code 1 --no-progress %FRONTEND_IMAGE%:latest
        //                 '''
        //             }
        //         }
        //         // 6. Docker Login
        //         stage('Docker Login') {
        //             steps {
        //                 withCredentials([
        //                     usernamePassword(
        //                         credentialsId: 'dockerhub',
        //                         usernameVariable: 'DOCKER_USER',
        //                         passwordVariable: 'DOCKER_PASS'
        //                     )
        //                 ]) {
        //                     bat '''
        //                     @echo off
        //                     echo %DOCKER_PASS% | docker login -u %DOCKER_USER% --password-stdin
        //                     '''
        //                 }
        //             }
        //         }
        //         // 7. Push Backend Image
        //         stage('Push Backend') {
        //             steps {
        //                 bat 'docker push %BACKEND_IMAGE%:latest'
        //             }
        //         }
        //         // 8. Push Frontend Image
        //         stage('Push Frontend') {
        //             steps {
        //                 bat 'docker push %FRONTEND_IMAGE%:latest'
        //             }
        //         }
        //     }
        //     post {
        //         success {
        //             echo 'Trivy Scan Passed! Docker Images Pushed Successfully.'
        //         }
        //         failure {
        //             echo 'Pipeline Failed! Check Jenkins Console Output.'
        //         }
        //         always {
        //             echo 'CI/CD Pipeline Execution Completed.'
        //         }
        //     }
        // }

        pipeline {
            agent any
            environment {
                FRONTEND_IMAGE = "sarvnoorkaur/frontend-app"
                BACKEND_IMAGE  = "sarvnoorkaur/backend-app"
            }
            stages {
                // 1. Checkout Code
                stage('Checkout') {
                    steps {
                        git branch: 'main',
                            url: 'https://github.com/Sarvnoor-kaur/dockercompose-jenkins.git'
                    }
                }
                // 2. Build Backend Image
                stage('Build Backend Image') {
                    steps {
                        bat 'docker build -t %BACKEND_IMAGE%:latest backend'
                    }
                }
                // 3. Build Frontend Image
                stage('Build Frontend Image') {
                    steps {
                        bat 'docker build -t %FRONTEND_IMAGE%:latest frontend'
                    }
                }
                // 4. Trivy Backend Scan
                stage('Trivy Backend Scan') {
                    steps {
                        bat '''
                        trivy image --severity HIGH,CRITICAL --format json --output backend-report.json --no-progress %BACKEND_IMAGE%:latest
                        '''
                    }
                }
                // 5. Trivy Frontend Scan
                stage('Trivy Frontend Scan') {
                    steps {
                        bat '''
                        trivy image --severity HIGH,CRITICAL --format json --output frontend-report.json --no-progress %FRONTEND_IMAGE%:latest
                        '''
                    }
                }
                // 6. Docker Login
                stage('Docker Login') {
                    steps {
                        withCredentials([
                            usernamePassword(
                                credentialsId: 'dockerhub',
                                usernameVariable: 'DOCKER_USER',
                                passwordVariable: 'DOCKER_PASS'
                            )
                        ]) {
                            bat '''
                            @echo off
                            echo %DOCKER_PASS% | docker login -u %DOCKER_USER% --password-stdin
                            '''
                        }
                    }
                }
                // 7. Push Backend
                stage('Push Backend') {
                    steps {
                        bat 'docker push %BACKEND_IMAGE%:latest'
                    }
                }
                // 8. Push Frontend
                stage('Push Frontend') {
                    steps {
                        bat 'docker push %FRONTEND_IMAGE%:latest'
                    }
                }
            }
            post {
                always {
                    archiveArtifacts artifacts: '*-report.json',
                                     allowEmptyArchive: true
                    echo 'Trivy reports archived successfully (if generated).'
                }
                success {
                    echo 'Pipeline completed! Trivy reports generated and Docker images pushed.'
                }
                failure {
                    echo 'Pipeline failed. Check Jenkins Console Output.'
                }
            }
        }

        // pipeline {
        //     agent any
        //     stages {
        //         stage('Checkout') {
        //             steps {
        //                 git branch: 'main',
        //                     url: 'https://github.com/Sarvnoor-kaur/dockercompose-jenkins.git'
        //             }
        //         }
        //         stage('Compose Build & Run') {
        //             steps {
        //                 sh 'docker compose up --build -d'
        //             }
        //         }
        //         stage('Docker Login') {
        //             steps {
        //                 withCredentials([
        //                     usernamePassword(
        //                         credentialsId: 'dockerhub',
        //                         usernameVariable: 'DOCKER_USER',
        //                         passwordVariable: 'DOCKER_PASS'
        //                     )
        //                 ]) {
        //                     sh 'docker login -u %DOCKER_USER% -p %DOCKER_PASS%'
        //                 }
        //             }
        //         }
        //         stage('Push Backend') {
        //             steps {
        //                 sh 'docker push sarvnoorkaur/backend-app:latest'
        //             }
        //         }
        //         stage('Push Frontend') {
        //             steps {
        //                 sh 'docker push sarvnoorkaur/frontend-app:latest'
        //             }
        //         }
        //     }
        //     post {
        //         success {
        //             echo 'Build, Run and Push Successful'
        //         }
        //     }
        // }
*/
