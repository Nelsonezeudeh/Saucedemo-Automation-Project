
pipeline {
    agent any

    options {
        timestamps()
    }

    environment {
        CI = 'true'
        PATH = "/usr/local/bin:${env.PATH}"
    }

    stages {
        stage('Check Environment') {
            steps {
                sh 'node --version'
                sh 'npm --version'
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Install Playwright Browsers') {
            steps {
                sh 'npx playwright install'
            }
        }

        stage('Run Cucumber BDD Tests') {
            steps {
                sh 'npm run test:bdd'
            }
        }

        stage('Run Playwright Tests') {
            steps {
                sh 'npm test'
            }
        }
    }

    post {
        always {
            archiveArtifacts(
                artifacts: 'playwright-report/**,test-results/**,reports/**',
                allowEmptyArchive: true
            )

            publishHTML(target: [
                reportName: 'Playwright HTML Report',
                reportDir: 'playwright-report',
                reportFiles: 'index.html',
                keepAll: true,
                alwaysLinkToLastBuild: true,
                allowMissing: true
            ])
        }

        success {
            echo 'All tests passed successfully!'
        }

        failure {
            echo 'Pipeline failed. Check the console output.'
        }
    }
}
