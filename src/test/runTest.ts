import * as path from 'path';
import * as Mocha from 'mocha';
import * as glob from 'glob';

export function run(): Promise<void> {
    const mocha = new Mocha({
        ui: 'tdd',
        color: true
    });

    return new Promise((resolve, reject) => {
        const testsPath = path.resolve(__dirname, '..', '..', 'src', 'test', 'suite');
        glob.glob('**/*.test.js', { cwd: testsPath }, (err, files) => {
            if (err) {
                reject(err);
                return;
            }

            files.forEach(file => {
                mocha.addFile(path.resolve(testsPath, file));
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
