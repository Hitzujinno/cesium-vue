import antfu from '@antfu/eslint-config'

export default antfu({
    vue: true,
    typescript: true,
    stylistic: {
        indent: 4,
        quotes: 'single',
        semi: false
    },
    rules: {
        'no-console': 'off',
        'style/comma-dangle': ['error', 'never'],
        'style/object-curly-spacing': ['error', 'always'],
        'style/array-bracket-spacing': ['error', 'never'],
        'style/arrow-parens': ['error', 'as-needed'],
        'style/max-len': ['error', { code: 120 }],
        'eqeqeq': ['error', 'always'],
        'no-multiple-empty-lines': 'error'
    }
})
