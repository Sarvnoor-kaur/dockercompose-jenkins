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
//                 url: 'https://github.com/Sarvnoor-kaur/dockercompose-jenkins.git'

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