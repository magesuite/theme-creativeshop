const config = require('@creativestyle/magesuite-frontend-builder/config/tslint');

module.exports = {
    ...config,
    linterOptions: {
        exclude: [
            ...config.linterOptions.exclude,
            'src/vendors/**',
            'src/web/js/vendor/**',
        ],
    },
};
