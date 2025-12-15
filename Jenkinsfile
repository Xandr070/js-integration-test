pipeline {
    agent any
    
    stages {
        stage('Подготовка') {
            steps {
                echo '📦 Устанавливаем зависимости...'
                bat 'npm install'
            }
        }
        
        stage('Интеграционные тесты') {
            steps {
                echo '🧪 Запускаем интеграционные тесты...'
                script {
                    try {
                        // Запускаем тесты с выводом в консоль
                        bat 'npm run test:integration -- --verbose'
                        
                        echo '✅ Все интеграционные тесты пройдены!'
                    } catch (error) {
                        echo '❌ Интеграционные тесты провалились'
                        error('Тесты не пройдены')
                    }
                }
            }
        }
    }
    
    post {
        always {
            echo '🧹 Очистка рабочего пространства...'
        }
        success {
            echo '🎉 Пайплайн успешно завершен!'
        }
        failure {
            echo '💥 Пайплайн завершился с ошибкой'
        }
    }
}

