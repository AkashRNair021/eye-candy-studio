const fs = require('fs');
const path = require('path');

module.exports = (req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');

    const mapsDir = path.join(process.cwd(), 'maps');

    fs.readdir(mapsDir, (err, files) => {
        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        const validMaps = files
            .filter(f => /\.(jpe?g|png)$/i.test(f))
            .sort();

        return res.status(200).json(validMaps);
    });
};