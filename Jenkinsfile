pipeline {
    agent any

    environment {
        // Define any environment variables here if needed
        COMPOSE_PROJECT_NAME = "assn27_jenkins"
    }

    stages {
        stage('Clean Workspace') {
            steps {
                cleanWs()
            }
        }

        stage('Checkout Code') {
            steps {
                checkout scm
            }
        }

        stage('Stop Old Containers') {
            steps {
                // Ignore errors if the containers are not running
                catchError(buildResult: 'SUCCESS', stageResult: 'SUCCESS') {
                    bat 'docker-compose down' // Using bat for Windows
                }
            }
        }

        stage('Build Docker Images') {
            steps {
                bat 'docker-compose build'
            }
        }

        stage('Deploy Containers') {
            steps {
                bat 'docker-compose up -d'
            }
        }

        stage('Verify Deployment') {
            steps {
                // Small sleep to allow containers to start
                sleep time: 10, unit: 'SECONDS'
                bat 'docker-compose ps'
            }
        }
    }

    post {
        always {
            echo 'Pipeline finished.'
        }
        success {
            echo 'Application successfully built and deployed via Jenkins!'
        }
        failure {
            echo 'Pipeline failed. Please check the logs.'
        }
    }
}
