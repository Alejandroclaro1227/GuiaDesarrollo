/**
 * ============================================================================
 * CONFIGURACIÓN DE ESLINT
 * ============================================================================
 * 
 * ESLint ayuda a mantener un código consistente y libre de errores.
 * 
 * USO:
 * - npm run lint        - Verificar errores
 * - npm run lint:fix    - Corregir errores automáticamente
 * 
 * ============================================================================
 */

module.exports = {
    env: {
        node: true,
        es2021: true,
        commonjs: true
    },
    extends: [
        'eslint:recommended'
    ],
    parserOptions: {
        ecmaVersion: 2021,
        sourceType: 'module'
    },
    rules: {
        // Errores comunes
        'no-unused-vars': ['warn', { 
            argsIgnorePattern: '^_',
            varsIgnorePattern: '^_'
        }],
        'no-console': 'off', // Permitir console.log en desarrollo
        'no-undef': 'error',
        
        // Estilo de código
        'indent': ['error', 4, { SwitchCase: 1 }],
        'quotes': ['error', 'single', { avoidEscape: true }],
        'semi': ['error', 'always'],
        'comma-dangle': ['error', 'never'],
        
        // Mejores prácticas
        'eqeqeq': ['error', 'always'],
        'curly': ['error', 'all'],
        'no-eval': 'error',
        'no-implied-eval': 'error',
        'no-new-func': 'error',
        
        // Espacios y formato
        'no-trailing-spaces': 'error',
        'eol-last': ['error', 'always'],
        'no-multiple-empty-lines': ['error', { max: 2, maxEOF: 1 }],
        
        // Funciones
        'no-unused-expressions': 'error',
        'no-return-await': 'error'
    }
};

