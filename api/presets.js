const fs = require('fs');
const path = require('path');

module.exports = (req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');

    const presetsFile = path.join(
        process.cwd(),
        'presets_parsed.json'
    );

    fs.readFile(presetsFile, 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        res.setHeader('Content-Type', 'application/json');
        return res.status(200).send(data);
    });
};