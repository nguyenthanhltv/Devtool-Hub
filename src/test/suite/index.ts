import * as path from 'path';
import * as Mocha from 'mocha';
import * as glob from 'glob';

export function run(): Promise<void> {
    const mocha = new Mocha({
        ui: 'tdd',
        color: true
    });

    return new Promise((resolve, reject) => {
        const testsRoot = path.resolve(__dirname, '..');
        glob.glob('**/*.test.js', { cwd: testsRoot }, (err, files) => {
            if (err) {
                reject(err);
                return;
            }

            files.forEach(file => {
                mocha.addFile(path.join(testsRoot, file));
            });

            try {
                mocha.run(failures => {
                    if (failures > 0) {
                        reject(new Error(`${failures} tests failed`));
                    } else {
                        resolve();
                    }
                });
            } catch (err) {
                reject(err);
            }
        });
    });
}
