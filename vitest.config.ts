import {defineConfig} from 'vitest/config';

export default defineConfig({
    test: {
        include: ['test/**/*.test.{js,jsx,ts,tsx}'],
        environment: 'node',
        restoreMocks: true,
        setupFiles: ['test/helpers/setup.ts']
    }
});
