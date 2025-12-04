// ===========================
// GRUNTFILE.JS
// ===========================

module.exports = function(grunt) {
    // Configuração do Grunt
    grunt.initConfig({
        pkg: grunt.file.readJSON('package.json'),

        // ===========================
        // TAREFA: COMPILAR LESS
        // ===========================
        less: {
            development: {
                options: {
                    paths: ['src/less'],
                    strictMath: false,
                    sourceMap: true,
                    sourceMapFilename: 'dist/css/styles.css.map',
                    sourceMapURL: 'styles.css.map',
                    sourceMapRootpath: '../'
                },
                files: {
                    'dist/css/styles.css': 'src/less/styles.less'
                }
            },
            production: {
                options: {
                    paths: ['src/less'],
                    strictMath: false,
                    compress: true,
                    cleancss: true
                },
                files: {
                    'dist/css/styles.css': 'src/less/styles.less'
                }
            }
        },

        // ===========================
        // TAREFA: COMPRIMIR JAVASCRIPT
        // ===========================
        uglify: {
            options: {
                mangle: true,
                compress: true,
                output: {
                    comments: false
                }
            },
            dev: {
                options: {
                    beautify: true,
                    mangle: false,
                    compress: false
                },
                files: {
                    'dist/js/scripts.js': [
                        'src/js/utils.js',
                        'src/js/dom.js',
                        'src/js/app.js'
                    ]
                }
            },
            prod: {
                files: {
                    'dist/js/scripts.min.js': [
                        'src/js/utils.js',
                        'src/js/dom.js',
                        'src/js/app.js'
                    ]
                }
            }
        },

        // ===========================
        // TAREFA: WATCH (OBSERVAR MUDANÇAS)
        // ===========================
        watch: {
            less: {
                files: ['src/less/**/*.less'],
                tasks: ['less:development'],
                options: {
                    livereload: true
                }
            },
            js: {
                files: ['src/js/**/*.js'],
                tasks: ['uglify:dev'],
                options: {
                    livereload: true
                }
            }
        }
    });

    // ===========================
    // CARREGAR PLUGINS
    // ===========================
    grunt.loadNpmTasks('grunt-contrib-less');
    grunt.loadNpmTasks('grunt-contrib-uglify');
    grunt.loadNpmTasks('grunt-contrib-watch');

    // ===========================
    // TAREFAS CUSTOMIZADAS
    // ===========================
    
    // Tarefa padrão (desenvolvimento)
    grunt.registerTask('default', [
        'less:development',
        'uglify:dev'
    ]);

    // Tarefa para produção
    grunt.registerTask('build', [
        'less:production',
        'uglify:prod'
    ]);

    // Tarefa para compilar LESS apenas
    grunt.registerTask('compile-less', ['less:development']);

    // Tarefa para comprimir JavaScript apenas
    grunt.registerTask('compress-js', ['uglify:prod']);

    // Tarefa para modo desenvolvimento com watch
    grunt.registerTask('dev', [
        'less:development',
        'uglify:dev',
        'watch'
    ]);

    // Log de sucesso
    grunt.registerTask('greeting', function() {
        grunt.log.writeln('═══════════════════════════════════════');
        grunt.log.writeln('  Grunt Automation - Exercício Módulo 17');
        grunt.log.writeln('═══════════════════════════════════════');
        grunt.log.writeln('✓ LESS compilado com sucesso!');
        grunt.log.writeln('✓ JavaScript comprimido com sucesso!');
        grunt.log.writeln('═══════════════════════════════════════');
    });

    grunt.registerTask('start', [
        'default',
        'greeting'
    ]);
};
